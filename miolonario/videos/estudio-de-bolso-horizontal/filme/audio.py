"""Alinha os takes oficiais do Gemini; prepara stems e a duração editorial."""
import csv
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
WORK = Path(sys.argv[1]).resolve()
VOICES = WORK / "voz"
PARTIAL = "--partial" in sys.argv
ASSETS = WORK / ("amostra" if PARTIAL else "projeto") / "assets"
RATE = 48000
FPS = 30


def run(*args, **options):
    return subprocess.run(args, check=True, **options)


def tokens(text):
    flat = unicodedata.normalize("NFKD", text.lower()).encode("ascii", "ignore").decode()
    return re.findall(r"[a-z0-9]+", flat)


def decode(file, filters="anull"):
    result = run("ffmpeg", "-v", "error", "-i", str(file), "-af", filters,
                 "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-", capture_output=True)
    return np.frombuffer(result.stdout, dtype="<f4")


def wav(file, samples):
    import wave

    with wave.open(str(file), "wb") as output:
        output.setnchannels(samples.shape[1] if samples.ndim == 2 else 1)
        output.setsampwidth(2)
        output.setframerate(RATE)
        output.writeframes((np.clip(samples, -1, 1) * 32767).astype("<i2").tobytes())


def main():
    ASSETS.mkdir(parents=True, exist_ok=True)
    with (HERE / "roteiro.tsv").open() as script:
        lines = list(csv.reader(script, delimiter="\t"))
    model = None
    takes = []
    batch_meta = VOICES / "alinhamento-v2"
    batch_meta.mkdir(exist_ok=True)
    for cue, voice, _, text in lines:
        path = VOICES / f"{cue}.wav"
        if PARTIAL and not path.exists():
            break
        sidecar = batch_meta / f"{cue}.json"
        if sidecar.exists() and sidecar.stat().st_mtime >= path.stat().st_mtime:
            words = json.loads(sidecar.read_text())
        else:
            if model is None:
                model = WhisperModel("base", device="cpu", compute_type="int8", local_files_only=True)
            segments, _ = model.transcribe(str(path), language="pt", word_timestamps=True,
                                           condition_on_previous_text=False, beam_size=5)
            words = [{"w": word.word.strip(), "s": round(word.start, 3), "e": round(word.end, 3)}
                     for segment in segments for word in segment.words or []]
            if not words:
                raise RuntimeError(f"Nenhuma fala detectada no take {cue}")
            sidecar.write_text(json.dumps(words, ensure_ascii=False))
        samples = decode(path)
        aligned = np.abs(samples[:len(samples) // 480 * 480].reshape(-1, 480)).max(axis=1)
        active = np.flatnonzero(aligned > 0.008)
        if active.size == 0:
            raise RuntimeError(f"Áudio inaudível no take {cue}")
        start = max(0, min((int(active[0]) - 7) / 100, words[0]["s"] - 0.04))
        end = min(len(samples) / RATE, max((int(active[-1]) + 9) / 100, words[-1]["e"] + 0.03))
        expected = tokens(text)
        heard = [token for word in words for token in tokens(word["w"])]
        if len(expected) <= 9 and len(heard) >= len(expected) * 1.7:
            # Some brief TTS turns repeat the utterance. Keep one complete take.
            split = next((i for i in range(1, len(words)) if tokens(words[i]["w"]) == expected[:1]
                          and i >= len(expected) - 1), None)
            if split is not None:
                end = min(end, (words[split - 1]["e"] + words[split]["s"]) / 2)
                words = words[:split]
        takes.append(dict(id=cue, speaker=voice, text=text, words=words, path=path,
                          trim=start, end=end))
        print(cue, round(end - start, 2), len(words), flush=True)

    pauses = {
        "01": 0.35, "02": 0.32, "03a": 0.62, "03b": 0.30, "03c": 0.32, "03d": 0.50,
        "04": 0.36, "05": 0.38, "06a": 0.40, "06b": 0.35, "06c": 0.44, "06d": 0.34,
        "06e": 1.17, "06f": 0.34, "06g": 0.52, "07": 0.43, "08": 0.37,
        "09": 0.42, "10": 0.38, "11": 0.42, "12": 0.52, "13": 1.65
    }
    prerolls = {"01": 0.30, "02": 0.22, "03a": 0.24, "04": 2.7, "05": 0.30,
                "06a": 1.20, "07": 0.32, "08": 0.31, "09": 0.26, "10": 0.22,
                "11": 0.48, "12": 0.34, "13": 0.66}

    # Insert visual punctuation between complete phrases; do not cut into words.
    inserts = {"04": [("talvez esse", 1.05)], "05": [("voce pode criar", 2.25)],
               "11": [("e eu tambem", 0.60)], "12": [("o que voce vai construir", 0.55)]}
    nominal = sum(t["end"] - t["trim"] for t in takes)
    room = sum(pauses.values()) + sum(prerolls.values()) + sum(d for v in inserts.values() for _, d in v)
    # The brief allows the film to follow the narration. Keep breathing room
    # and cap the tempo correction when the full script runs past four minutes.
    speed = min(1.10, max(1, nominal / (238 - room)))

    scenes = []
    bus = []
    position = 0
    for take in takes:
        cue = take["id"]
        scene_id = int(cue[:2])
        if not scenes or scenes[-1]["id"] != scene_id:
            scenes.append(dict(id=scene_id, start=position / RATE, lines=[]))
        scene = scenes[-1]
        lead = round(prerolls.get(cue, 0) * RATE)
        bus.append(np.zeros(lead, dtype=np.float32))
        position += lead
        trim, end = take["trim"], take["end"]
        filters = (f"atrim=start={trim}:end={end},asetpts=PTS-STARTPTS,atempo={speed:.8f},"
                   "highpass=f=75,acompressor=threshold=0.15:ratio=2.1:attack=8:release=80")
        speech = decode(take["path"], filters).copy()
        peak = max(float(np.max(np.abs(speech))), 0.01)
        rms = max(float(np.sqrt(np.mean(speech ** 2))), 0.001)
        speech *= min(0.64 / peak, 0.106 / rms) * {"03b": 1.18, "03c": 0.35}.get(cue, 1)
        fade = min(240, len(speech) // 2)
        speech[:fade] *= np.linspace(0, 1, fade)
        speech[-fade:] *= np.linspace(1, 0, fade)
        words = [dict(w=word["w"], s=max(0, (word["s"] - trim) / speed),
                      e=max(0, (word["e"] - trim) / speed)) for word in take["words"]]
        for phrase, delay in inserts.get(cue, []):
            start_words = [tokens(word["w"]) for word in words]
            sought = tokens(phrase)
            choices = [i for i in range(len(words))
                       if [t for w in start_words[i:i + len(sought)] for t in w] == sought]
            if not choices:
                print(f"Aviso: montagem não achou âncora '{phrase}' em {cue}", flush=True)
                continue
            k = choices[0]
            before = words[max(0, k - 1)]["e"]
            at = round((before + words[k]["s"]) / 2 * RATE)
            at = min(len(speech), max(0, at))
            speech = np.concatenate((speech[:at], np.zeros(round(delay * RATE)), speech[at:]))
            for word in words[k:]:
                word["s"] += delay
                word["e"] += delay
        origin = (position / RATE) - scene["start"]
        for word in words:
            word["s"] = round(word["s"] + origin, 4)
            word["e"] = round(word["e"] + origin, 4)
        scene["lines"].append(dict(id=cue, speaker=take["speaker"], text=take["text"],
                                   start=origin, end=origin + len(speech) / RATE, words=words))
        envelope = np.pad(speech, (0, (-len(speech)) % 1600)).reshape(-1, 1600)
        level = np.sqrt(np.mean(envelope ** 2, axis=1))
        scene["lines"][-1]["level"] = np.round(np.clip(level * 8, 0, 1), 3).tolist()
        if take["speaker"] == "Puck":
            # RMS envelope at 120 Hz; jaw stays closed outside voiced syllables.
            cells = np.pad(speech, (0, (-len(speech)) % 400)).reshape(-1, 400)
            level = np.sqrt(np.mean(cells ** 2, axis=1))
            scene["lines"][-1]["jaw"] = np.round(np.clip((level - 0.009) * 11, 0, 1), 3).tolist()
        rest = round(pauses[cue] * RATE)
        if cue[-1].isdigit() or cue in ("03d", "06g"):
            rest += (-(position + len(speech) + rest)) % (RATE // FPS)
        bus.extend([speech, np.zeros(rest, dtype=np.float32)])
        position += len(speech) + rest
        scene["duration"] = position / RATE - scene["start"]

    wav(ASSETS / "locucao.wav", np.concatenate(bus))
    output = {"duration": position / RATE, "fps": FPS, "speed": round(speed, 5), "scenes": scenes}
    output["partial"] = PARTIAL
    (WORK / ("amostra.json" if PARTIAL else "montagem.json")).write_text(
        json.dumps(output, ensure_ascii=False, indent=2) + "\n")
    print("Duração final", output["duration"], "segundos", flush=True)


if __name__ == "__main__":
    main()
