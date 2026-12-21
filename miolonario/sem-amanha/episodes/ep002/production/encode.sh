#!/bin/bash
# Run from ep002, after capturing frames. Never overwrite an existing delivery.
set -eu
frames=${FRAMES:-/tmp/opencode/frames/}
video=${1:-../../../../out/sem-amanha-ep002_v01.mp4}
mkdir -p "$(dirname "$video")"
node -e 'const fs=require("node:fs");for(let n=0;n<4410;n++){let f=process.argv[1]+String(n).padStart(5,"0")+".jpg";if(!fs.existsSync(f)||fs.statSync(f).size<1000)throw Error(f)}' "$frames"
ffmpeg -nostdin -n -loglevel error -xerror -framerate 30 -start_number 0 -i "${frames}%05d.jpg" -i audio/mix.wav -t 147 -map 0:v:0 -map 1:a:0 -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p' -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -threads 2 -c:a aac -ar 48000 -b:a 192k -movflags +faststart -metadata title='SEM AMANHÃ | EP002 — Ainda estamos vivos' "$video"
