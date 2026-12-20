#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p /tmp/opencode/frames ../../../../../out
out=../../../../../out/sem-amanha-ep001_v04.mp4
if [[ -e $out ]]; then echo 'Preserve a versão existente antes da exportação.' >&2; exit 2; fi
node prepare.mjs
if [[ ! -f assets/master.wav ]]; then ../../../../../.venv/bin/python mix.py; fi
node capture.cjs "${FIRST_FRAME:-0}" 4350
ffmpeg -nostdin -v error -n -framerate 30 -i '/tmp/opencode/frames/%05d.jpg' -i assets/master.wav -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p' -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -threads 2 -preset veryfast -crf 17 -c:a aac -b:a 192k -movflags +faststart "$out"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels,duration "$out"
ffmpeg -nostdin -v error -xerror -i "$out" -f null -
sha256sum "$out"
