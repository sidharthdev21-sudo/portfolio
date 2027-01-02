#!/bin/bash
# ./make.sh ep04 [ep05 ...]  ->  out/ep04.mp4
set -e
cd "$(dirname "$0")"
for e in "$@"; do
  python3 src/audio.py "$e"
  pids=(); for w in 0 1 2 3; do node src/render.js "$e" seg $w 4 & pids+=($!); done
  for p in "${pids[@]}"; do wait "$p"; done
  for w in 0 1 2 3; do echo "file '${e}_$w.mp4'"; done > "out/$e.txt"
  ffmpeg -v error -y -f concat -safe 0 -i "out/$e.txt" -i "out/$e.wav" -c:v copy -c:a aac -b:a 192k -movflags +faststart "out/$e.mp4"
  echo "Done: out/$e.mp4"
done
