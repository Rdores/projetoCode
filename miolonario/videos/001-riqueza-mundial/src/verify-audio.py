"""Measure voice alignment and dominance in an exported MP4."""

import argparse
import json
import subprocess
from pathlib import Path

import numpy as np
from scipy.signal import correlate


RATE = 24000
OUTRO = 3695 / 30
BASE = Path(__file__).resolve().parent.parent


def decode(path, stereo_mix=False):
    mix = ["-af", "pan=mono|c0=0.5*c0+0.5*c1"] if stereo_mix else []
    pcm = subprocess.check_output([
        "ffmpeg", "-v", "error", "-i", str(path), "-map", "0:a:0",
        *mix, "-ac", "1", "-ar", str(RATE), "-f", "f32le", "pipe:1",
    ])
    return np.frombuffer(pcm, "<f4")


def verify(export, source, position, gain, start, end):
    original = source[round(start * RATE):round(end * RATE)]
    expected = round((position + start) * RATE)
    room = int(.06 * RATE)
    candidates = export[expected - room:expected + len(original) + room]
    peak = int(correlate(candidates, original, mode="valid", method="fft").argmax())
    found = candidates[peak:peak + len(original)]
    scale = float(np.vdot(found, original) / np.vdot(original, original))
    voice = original * scale
    residual = found - voice
    dominance = 20 * np.log10(np.linalg.norm(voice) / max(np.linalg.norm(residual), .000001))
    return {
        "video_seconds": round(position + start, 3),
        "offset_ms": round((peak - room) * 1000 / RATE, 3),
        "similarity": round(float(np.corrcoef(found, original)[0, 1]), 5),
        "measured_gain": round(scale, 3),
        "track_gain": gain,
        "voice_over_residual_db": round(float(dominance), 1),
    }


def check_all_voice(export, source, position, offset_ms):
    start = round((position + offset_ms / 1000) * RATE)
    filtered = export[start:start + len(source)]
    if len(filtered) != len(source):
        raise SystemExit("Arquivo exportado não contém toda a janela de voz.")
    similarities = []
    for left in range(0, len(source), RATE // 2):
        original = source[left:left + RATE // 2]
        if np.sqrt(np.mean(original ** 2)) < .04:
            continue
        reference = filtered[left:left + len(original)]
        similarity = float(np.corrcoef(reference, original)[0, 1])
        if not np.isfinite(similarity) or similarity < .90:
            raise SystemExit(f"Queda de integridade da fala em {position + left / RATE:.3f} s.")
        similarities.append(similarity)
    return {"windows": len(similarities), "min_similarity": round(min(similarities), 5)}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("export", type=Path)
    args = parser.parse_args()
    export = decode(args.export, stereo_mix=True)
    narration = decode(BASE / "audio/narracao.wav")
    ending = decode(BASE / "audio/encerramento.wav")
    sample_windows = [(0.30, 4.60), (16.64, 19.11), (42, 46.45), (65.58, 70.52),
                      (85.78, 89.44), (114.70, 119.93), (120.71, 122.92)]
    results = [verify(export, narration, 0, 1, start, end) for start, end in sample_windows]
    results.append(verify(export, ending, OUTRO, .82, .11, 3.65))
    print(json.dumps({
        "anchors": results,
        "full_voice": {
            "narration": check_all_voice(export, narration, 0, results[0]["offset_ms"]),
            "ending": check_all_voice(export, ending, OUTRO, results[-1]["offset_ms"]),
        },
    }, indent=2))
    if any(abs(row["offset_ms"]) > 20 or row["similarity"] < .96 for row in results):
        raise SystemExit("Desalinhamento ou interferência excessiva em uma janela de voz.")


if __name__ == "__main__":
    main()
