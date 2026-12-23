#!/usr/bin/env bash
set -euo pipefail
dst=${1:-../../../../out/sem-amanha-ep003_v01.mp4}
frames=${FRAMES:-/tmp/opencode/frames/}
count=$(node -p "Math.round(require('./audio/edit.json').duration*30)")
test ! -e "$dst"
for ((i=0;i<count;i++)); do
  printf -v file '%s%05d.jpg' "$frames" "$i"
  test -s "$file" || { echo "Missing: $file"; exit 1; }
done
ffmpeg -v error -n -framerate 30 -i "${frames}%05d.jpg" -i audio/mix.wav \
  -map 0:v:0 -map 1:a:0 -frames:v "$count" -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p' \
  -c:v libx264 -crf 18 -maxrate 3850k -bufsize 7200k -preset fast -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 160k -ar 48000 -movflags +faststart -metadata title='Sem Amanhã · Ep. 03 — O banco vazio' "$dst"
../../../../.venv/bin/python production/verify.py "$dst"
