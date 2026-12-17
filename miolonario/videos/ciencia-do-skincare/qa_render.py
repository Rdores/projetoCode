"""Confere MP4 renderizado e copia-o para out/ sem remover arquivos antigos."""
import json
from pathlib import Path
import shutil
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SOURCE = Path(sys.argv[1]) if len(sys.argv)>1 else Path("/tmp/opencode/ciencia-do-skincare-v2.mp4")
DESTINATION = Path(sys.argv[2]) if len(sys.argv)>2 else ROOT / "out" / "ciencia-do-skincare.mp4"

if not SOURCE.is_file():
    raise SystemExit(f"Render ausente: {SOURCE}")
result = subprocess.run(
    ["ffprobe", "-v", "error", "-show_entries",
     "format=duration:stream=codec_type,codec_name,width,height,r_frame_rate",
     "-of", "json", str(SOURCE)],
    check=True, capture_output=True, text=True,
)
data = json.loads(result.stdout)
video = next(s for s in data["streams"] if s["codec_type"] == "video")
audio = next(s for s in data["streams"] if s["codec_type"] == "audio")
duration = float(data["format"]["duration"])
assert (video["width"], video["height"], video["r_frame_rate"]) == (720, 1280, "30/1")
assert abs(duration - 243.06) < .12, duration
assert audio["codec_name"] == "aac", audio
assert SOURCE.stat().st_size < shutil.disk_usage(DESTINATION.parent).free - 30_000_000, (
    "Espaço insuficiente para copiar o render sem sacrificar os demais arquivos."
)
if DESTINATION.exists():
    raise SystemExit(f"Saída já existe, não sobrescrever: {DESTINATION}")
shutil.copy2(SOURCE, DESTINATION)
for t in (1, 85, 185, 240):
    subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", str(t),
         "-i", str(SOURCE), "-frames:v", "1", f"/tmp/opencode/{DESTINATION.stem}-{t}.png"],
        check=True,
    )
print(json.dumps({"mp4": str(DESTINATION), "duration": duration, "size": SOURCE.stat().st_size,
                  "video": video, "audio": audio}, ensure_ascii=False, indent=2))
