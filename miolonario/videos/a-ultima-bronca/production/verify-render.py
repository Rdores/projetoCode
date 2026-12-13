"""Verify the delivery container and compare all 28 AAC speech intervals to the reference."""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np


episode = Path(__file__).resolve().parent.parent
manifest = json.loads((episode / "manifesto-audio.json").read_text())
render = Path(sys.argv[1])
probe = json.loads(subprocess.check_output([
    "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(render)
]))
video, audio = [
    next(stream for stream in probe["streams"] if stream["codec_type"] == kind)
    for kind in ("video", "audio")
]
assert (video["width"], video["height"], video["avg_frame_rate"]) == (720, 1280, "30/1")
assert int(video["nb_frames"]) == 3939
assert audio["codec_name"] == "aac"
assert abs(float(probe["format"]["duration"]) - manifest["duracao_total_s"]) <= 1 / 30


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
    x, y = original[a:b], exported[a:b]
    assert len(x) == len(y) and np.any(y), line["id"]
    score = float(np.dot(x, y) / (np.linalg.norm(x) * np.linalg.norm(y)))
    assert score > .95, (line["id"], score)
    results.append(score)

silences = []
by_id = {line["id"]: line for line in manifest["falas"]}
for pause in manifest["pausas_de_montagem"]:
    a = by_id[pause["apos"]]["fim_na_referencia_s"] + .08
    b = by_id[pause["antes"]]["inicio_na_referencia_s"] - .08
    peak = float(np.max(np.abs(exported[round(a * 24000):round(b * 24000)])))
    assert peak < .001, (pause["apos"], peak)
    silences.append(peak)

print(json.dumps({
    "duration": probe["format"]["duration"], "frames": video["nb_frames"],
    "video": f'{video["width"]}x{video["height"]} @ {video["avg_frame_rate"]}',
    "audio": audio["codec_name"], "audio_duration": audio["duration"],
    "line_count": len(results), "min_pcm_correlation": round(min(results), 5),
    "pause_peak": silences,
}, indent=2))
