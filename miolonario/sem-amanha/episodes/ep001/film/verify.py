"""Inspect the encoded delivery independently of the WebGL render cache."""

import json, hashlib, subprocess as sp, re
from pathlib import Path
import numpy as np
from scipy.io import wavfile

file = Path("../../../../../out/sem-amanha-ep001_v04.mp4")
probe = json.loads(
    sp.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "stream=codec_name,width,height,r_frame_rate,nb_frames,duration,sample_rate,channels",
            "-of",
            "json",
            str(file),
        ]
    )
)
video, audio = probe["streams"]
assert (video["width"], video["height"], video["r_frame_rate"], video["nb_frames"]) == (
    720,
    1280,
    "30/1",
    "4350",
)
assert audio["codec_name"] == "aac" and abs(float(audio["duration"]) - 145) < 0.04
cmd = ["ffmpeg", "-nostdin", "-xerror", "-i", str(file)]
res = sp.run(
    cmd
    + [
        "-vf",
        "blackdetect=d=0.065:pix_th=0.035:pic_th=0.98",
        "-af",
        "ebur128=peak=true",
        "-f",
        "null",
        "-",
    ],
    capture_output=True,
    check=True,
    text=True,
)
black = [s.split("] ")[-1] for s in res.stderr.splitlines() if "black_start:" in s]
for b in black:
    start = float(re.search("black_start:([.0-9]+)", b).group(1))
    assert 25.96 <= start <= 26.18 or 144.72 <= start, b
levels = res.stderr.rsplit("Summary:", 1)[-1].strip()
# Check waveform alignment on each actual utterance, allowing for AAC artifacts.
decoded = np.frombuffer(
    sp.check_output(
        cmd + ["-v", "error", "-vn", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"]
    ),
    dtype=np.float32,
)
sr, master = wavfile.read("assets/master.wav")
master = master.mean(axis=1) / 32768
stems = Path("/tmp/opencode/sem-stems")
voice = wavfile.read(stems / "voz.wav")[1].mean(axis=1) / 32768
cues = json.load(open("cues.json"))["cues"]
spoken = [c for c in cues if c["stem"] == "voz"]
assert len(spoken) == 20 == len(set(c["id"] for c in spoken))
sync = {}
for c in spoken:
    a = round(sr * c["t"])
    b = round(sr * (c["t"] + c["trim"][1]))
    x = decoded[a:b]
    sync[c["id"]] = {
        "master": round(float(np.corrcoef(x, master[a:b])[0, 1]), 4),
        "voice": round(float(np.corrcoef(x, voice[a:b])[0, 1]), 4),
    }
    assert sync[c["id"]]["master"] > 0.96, (c["id"], sync[c["id"]])
res = dict(
    sha256=hashlib.sha256(file.read_bytes()).hexdigest(),
    bytes=file.stat().st_size,
    streams=probe["streams"],
    black=black,
    levels=levels,
    sync=sync,
    cues=len(cues),
)
print(json.dumps(res, indent=2))
Path("delivery.json").write_text(json.dumps(res, indent=2) + "\n")
