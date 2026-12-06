#!/usr/bin/env bash
# Contact sheets from an export_video MP4, for checking an animation frame by frame.
# Usage: contact-sheet.sh <video.mp4> <out-dir> [beat-start-seconds] [beat-length-seconds]
#   sheet.png — 8 frames side by side: t = 0, 0.30, 0.43, 0.60, 0.80, 1.10, 1.50, 1.77 s (30 fps)
#   last.png  — the last frame at full size, to compare with the static component
#   beat.png  — every frame of one beat (default 0.9 s for 0.5 s) in a 5 × 3 grid
# Needs ffmpeg on PATH (macOS: brew install ffmpeg; Linux: apt install ffmpeg).
set -euo pipefail
in="${1:?video.mp4}"; out="${2:?out-dir}"; ss="${3:-0.9}"; len="${4:-0.5}"
command -v ffmpeg >/dev/null || { echo "ffmpeg not found — install it, or check the video by eye" >&2; exit 2; }
mkdir -p "$out"
ffmpeg -y -loglevel error -i "$in" \
  -vf "select='eq(n\,0)+eq(n\,9)+eq(n\,13)+eq(n\,18)+eq(n\,24)+eq(n\,33)+eq(n\,45)+eq(n\,53)',scale=200:-1,tile=8x1" \
  -frames:v 1 "$out/sheet.png"
ffmpeg -y -loglevel error -sseof -0.05 -i "$in" -frames:v 1 -update 1 "$out/last.png"
ffmpeg -y -loglevel error -ss "$ss" -t "$len" -i "$in" -vf "scale=200:-1,tile=5x3" -frames:v 1 "$out/beat.png"
echo "$out/sheet.png $out/last.png $out/beat.png"
