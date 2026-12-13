"""Verify the delivery container and compare all 28 AAC speech intervals to the reference."""
import argparse
import json
import math
import subprocess
from pathlib import Path

import numpy as np


episode = Path(__file__).resolve().parent.parent
manifest = json.loads((episode / "manifesto-audio.json").read_text())
parser = argparse.ArgumentParser()
parser.add_argument("render", type=Path)
parser.add_argument("--edit", type=Path, help="Configuração da edição que alonga a pausa e adiciona o Foley")
args = parser.parse_args()
render = args.render
edit = json.loads(args.edit.read_text()) if args.edit else None
by_id = {line["id"]: line for line in manifest["falas"]}
delta = edit["respiro_adicional_s"] if edit else 0
insert = by_id[edit["inserir_antes_da_fala"]]["inicio_na_referencia_s"] if edit else math.inf
total = manifest["duracao_total_s"] + delta


def shifted(seconds):
    return seconds + (delta if seconds >= insert else 0)


probe = json.loads(subprocess.check_output([
    "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(render)
]))
video, audio = [
    next(stream for stream in probe["streams"] if stream["codec_type"] == kind)
    for kind in ("video", "audio")
]
assert (video["width"], video["height"], video["avg_frame_rate"]) == (720, 1280, "30/1")
assert int(video["nb_frames"]) == math.ceil(total * 30)
assert audio["codec_name"] == "aac"
assert abs(float(probe["format"]["duration"]) - total) <= 1 / 30


def pcm(path):
    data = subprocess.check_output([
        "ffmpeg", "-v", "error", "-i", str(path), "-map", "0:a:0",
        "-ac", "1", "-ar", "24000", "-f", "f32le", "-"
    ])
    return np.frombuffer(data, dtype="<f4")


original = pcm(episode / manifest["audio_sequencial"])
exported = pcm(render)
results = []
for line in manifest["falas"]:
    a, b = [round(line[f"{edge}_na_referencia_s"] * 24000) for edge in ("inicio", "fim")]
    offset = round(delta * 24000) if line["inicio_na_referencia_s"] >= insert else 0
    x, y = original[a:b], exported[a+offset:b+offset]
    assert len(x) == len(y) and np.any(y), line["id"]
    score = float(np.dot(x, y) / (np.linalg.norm(x) * np.linalg.norm(y)))
    assert score > .95, (line["id"], score)
    results.append(score)

silences = []
if edit:
    padded_dialogue = pcm(episode / "audio/falas-v04.flac")
    cut = round(insert * 24000)
    padding = round(delta * 24000)
    assert np.array_equal(padded_dialogue[:cut], original[:cut])
    assert np.array_equal(padded_dialogue[cut+padding:], original[cut:])
    assert not np.any(padded_dialogue[cut:cut+padding])
    foley = pcm(episode / "audio/efeitos-v04.flac")
    assert np.max(np.abs(padded_dialogue + foley)) <= 1

for pause in manifest["pausas_de_montagem"]:
    a = shifted(by_id[pause["apos"]]["fim_na_referencia_s"]) + .08
    b = shifted(by_id[pause["antes"]]["inicio_na_referencia_s"]) - .08
    lo, hi = round(a * 24000), round(b * 24000)
    peak = float(np.max(np.abs(exported[lo:hi])))
    if edit:
        source, mixed = foley[lo:hi], exported[lo:hi]
        alignment = float(np.dot(source, mixed) / (np.linalg.norm(source) * np.linalg.norm(mixed)))
        assert peak > .01 and alignment > .95, (pause["apos"], peak, alignment)
    else:
        assert peak < .001, (pause["apos"], peak)
    silences.append(peak)

print(json.dumps({
    "duration": probe["format"]["duration"], "frames": video["nb_frames"],
    "video": f'{video["width"]}x{video["height"]} @ {video["avg_frame_rate"]}',
    "audio": audio["codec_name"], "audio_duration": audio["duration"],
    "line_count": len(results), "min_pcm_correlation": round(min(results), 5),
    "pause_peak": silences, "added_pause_s": delta,
}, indent=2))
