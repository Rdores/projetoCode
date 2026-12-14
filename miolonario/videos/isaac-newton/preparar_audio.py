"""Gera ou importa a voz e propõe a marcação das cenas a partir da transcrição."""

import argparse
from difflib import SequenceMatcher
import json
import math
import os
from pathlib import Path
import re
import subprocess
import sys

HERE = Path(__file__).resolve().parent
PIPELINE = HERE.parents[2] / "scripts" / "audio_pipeline.py"
STYLE = (
    "Brazilian Portuguese documentary, addressing the listener directly. "
    "Curiosity and surprise for the apple; restrained sadness in childhood; "
    "quick, dry humor on the farm; subdued urgency as the plague closes Cambridge. "
    "Give the question about the Moon room to breathe, then build from quiet wonder "
    "to a sense of scale. Pause briefly before revealing the name Isaac Newton. "
    "Clear diction, natural cadence, no shouting. Read only the supplied script."
)


def tokens(text):
    return re.findall(r"\w+", text.casefold())


def caption_words(script, transcript):
    """Mantém a grafia do roteiro, usando a transcrição somente como relógio."""
    text = re.findall(r"\S+", script)
    heard = transcript["words"]
    matcher = SequenceMatcher(
        None, [tuple(tokens(word)) for word in text],
        [tuple(tokens(word["word"])) for word in heard], autojunk=False,
    )
    captions = []
    for operation, start, end, heard_start, heard_end in matcher.get_opcodes():
        if operation == "equal":
            for index, word in enumerate(text[start:end], heard_start):
                captions.append({**heard[index], "word": word})
        elif operation == "replace":
            onset, finish = heard[heard_start]["start"], heard[heard_end - 1]["end"]
            step = (finish - onset) / (end - start)
            for index, word in enumerate(text[start:end]):
                captions.append({"word": word, "start": onset + index * step,
                                 "end": onset + (index + 1) * step})
    return captions


def scene_cues(paragraphs, transcript):
    expected = []
    boundaries = []
    for paragraph in paragraphs:
        boundaries.append(len(expected))
        expected.extend(tokens(paragraph))

    spoken, timestamps = [], []
    for word in transcript["words"]:
        for token in tokens(word["word"]):
            spoken.append(token)
            timestamps.append(word["start"])

    matcher = SequenceMatcher(None, expected, spoken, autojunk=False)
    if matcher.ratio() < 0.85:
        raise ValueError("A transcrição diverge do roteiro; confira a gravação.")
    alignment = {
        source + offset: heard + offset
        for source, heard, count in matcher.get_matching_blocks()
        for offset in range(count)
    }
    starts = []
    for scene, boundary in enumerate(boundaries, 1):
        matches = [alignment.get(boundary + offset) for offset in range(4)]
        first = matches[0]
        following = matches[1]
        # A single substitution at the boundary (e.g. “Ao” for “Aos”)
        # can be located if the surrounding tokens leave exactly one slot.
        if first is None and following is not None and (
            boundary > 0 and alignment.get(boundary - 1) == following - 2
        ):
            first = following - 1
        if first is None or matches[1:] != list(range(first + 1, first + 4)):
            raise ValueError(f"Início da cena {scene} ambíguo; confira assets/voz.json.")
        starts.append(timestamps[first])
    duration = transcript["duration"]
    if not all(a < b for a, b in zip(starts, starts[1:] + [duration])):
        raise ValueError("Os tempos de cena não são estritamente crescentes.")

    fps = 30
    # Reserva 15 quadros para sustentar a composição final após a locução.
    end_frame = math.ceil(duration * fps) + 15
    cuts = [0, *(round(start * fps) for start in starts[1:]), end_frame]
    return {
        "fps": fps,
        "width": 720,
        "height": 1280,
        "durationFrames": end_frame,
        "reviewRequired": True,
        "scenes": [
            {"id": f"s{index + 1:03}", "startFrame": cuts[index],
             "endFrameExclusive": cuts[index + 1], "speechStart": start}
            for index, start in enumerate(starts)
        ],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--input-audio", type=Path, help="Gravação aprovada do roteiro integral.")
    source.add_argument("--reuse", action="store_true", help="Recalcula a marcação de voz.json.")
    args = parser.parse_args()
    script = (HERE / "roteiro.txt").read_text(encoding="utf-8").strip()
    output = HERE / "assets" / "voz.wav"
    transcript_path = output.with_suffix(".json")

    if not args.reuse:
        if not args.input_audio and not os.getenv("GEMINI_API_KEY"):
            parser.error("Configure GEMINI_API_KEY ou forneça a narração via --input-audio.")
        if output.exists() and (not args.input_audio or args.input_audio.resolve() != output):
            parser.error(f"{output} já existe. Use --reuse ou importe esse mesmo WAV.")
        command = [sys.executable, str(PIPELINE), script, str(output), "--voice", "Charon", "--style", STYLE]
        if args.input_audio:
            if not args.input_audio.is_file():
                parser.error(f"Gravação não encontrada: {args.input_audio}")
            command.extend(["--input-audio", str(args.input_audio.resolve())])
        subprocess.run(command, check=True)

    transcript = json.loads(transcript_path.read_text(encoding="utf-8"))
    if not output.is_file() or transcript.get("text") != script:
        raise ValueError("A voz ou seu JSON não correspondem ao roteiro atual.")
    cues = scene_cues(script.split("\n\n"), transcript)
    cues["captions"] = caption_words(script, transcript)
    cue_path = HERE / "assets" / "cenas.json"
    cue_path.write_text(json.dumps(cues, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Marcação gerada: {cue_path} — conferir cortes e atuação com o áudio.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
