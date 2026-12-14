"""Align EP001 dialogue IDs to *measured* word timestamps in the three original WAVs.

Run with the repository's .venv/bin/python. Fail rather than silently guess low-confidence lines.
"""
from __future__ import annotations

import difflib
import json
import re
import subprocess
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEECH = json.loads((ROOT / "audio/falas.json").read_text())


def norm(text: str) -> list[str]:
    text = unicodedata.normalize("NFD", text.lower())
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-z0-9]+", text)


def duration(path: Path) -> float:
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(result.stdout.strip())


def align(character: str, record: dict) -> list[dict]:
    path = ROOT / "audio/original" / f"{character}.wav"
    metadata = path.with_suffix(".json")
    if not path.is_file() or not metadata.is_file():
        raise RuntimeError(f"Original WAV/alignment missing for {character}; do not estimate duration")
    audio = json.loads(metadata.read_text())
    if audio["engine"] != "gemini-3.8-flash-tts" or audio["voice"] != record["voice"]:
        raise RuntimeError(f"Wrong TTS source or voice for {character}")
    raw_words = [word for word in audio["words"] if norm(word["word"])]
    heard = [norm(w["word"])[0] for w in raw_words]
    expected = []
    spans = {}
    for line in record["lines"]:
        start = len(expected)
        expected.extend(norm(line["text"]))
        spans[line["id"]] = (start, len(expected))
    matcher = difflib.SequenceMatcher(a=expected, b=heard, autojunk=False)
    mapping = {}
    for block in matcher.get_matching_blocks():
        for offset in range(block.size):
            mapping[block.a + offset] = block.b + offset
    records = []
    for line in record["lines"]:
        lo, hi = spans[line["id"]]
        aligned = [mapping[i] for i in range(lo, hi) if i in mapping]
        score = len(aligned) / max(1, hi - lo)
        # ASR may write informal Brazilian contractions differently or mistranscribe
        # "segunda-feira" while the adjacent line anchors are unambiguous.
        if score < .45 or not aligned:
            raise RuntimeError(
                f"{line['id']} alignment only {score:.0%}; inspect transcript/audio and "
                "correct this line before cutting"
            )
        first, last = raw_words[min(aligned)], raw_words[max(aligned)]
        records.append({
            "id": line["id"], "character": character, "mode": line.get("mode", "dialogue"),
            "text": line["text"], "startInOriginal": float(first["start"]),
            "endInOriginal": float(last["end"]), "matchedFraction": round(score, 3),
        })
    for i, line in enumerate(records):
        next_start = records[i + 1]["startInOriginal"] if i + 1 < len(records) else duration(path)
        if i == 0 and raw_words and line["startInOriginal"] - raw_words[0]["start"] < 1.25:
            # First word may be misrecognized ("Engraçado" -> "Engraçada");
            # include the leading utterance instead of slicing its opening.
            line["startInOriginal"] = float(raw_words[0]["start"])
        line["startInOriginal"] = max(
            0, round(line["startInOriginal"] - .09, 3)
        )
        line["endInOriginal"] = round(
            min(next_start - .02, duration(path), line["endInOriginal"] + .12), 3
        )
        if line["endInOriginal"] <= line["startInOriginal"]:
            raise RuntimeError(f"Empty range for {line['id']}")
        line["duration"] = round(line["endInOriginal"] - line["startInOriginal"], 3)
    return records


def main() -> None:
    cut_dir = ROOT / "audio/cuts"
    cut_dir.mkdir(parents=True, exist_ok=True)
    records = []
    for character, record in SPEECH["characters"].items():
        for line in align(character, record):
            source = ROOT / "audio/original" / f"{character}.wav"
            target = cut_dir / f"{line['id']}.wav"
            if target.exists():
                raise RuntimeError(f"Refusing to overwrite existing cut {target}")
            subprocess.run(
                ["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-i",
                 str(source), "-ss", str(line["startInOriginal"]), "-t",
                 str(line["duration"]), "-ac", "1", "-ar", "24000", "-c:a",
                 "pcm_s16le", str(target)],
                check=True,
            )
            line["measuredCutDuration"] = round(duration(target), 4)
            records.append(line)
    indexed = {line["id"]: line for line in records}
    if len(indexed) != len(records) or set(indexed) != set(SPEECH["scriptOrder"]):
        raise RuntimeError("Dialogue ID inventory does not match script order")
    payload = {
        "schema": 1, "source": "measured Gemini originals + faster-whisper words",
        "lines": [indexed[id] for id in SPEECH["scriptOrder"]],
    }
    target = ROOT / "production/alignment.json"
    target.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n")
    print(f"Aligned {len(records)} dialogue IDs; measured WAV cuts saved in {cut_dir}")


if __name__ == "__main__":
    main()
