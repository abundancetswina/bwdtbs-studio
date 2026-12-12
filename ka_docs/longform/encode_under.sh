#!/bin/bash
# Two-pass H.264 + AAC 128k so a long-form episode fits under a size cap (GitHub raw hosting: keep under 95 MB).
# Usage: encode_under.sh <in.mp4> <out.mp4> [target_MB=92]
IN=$1; OUT=$2; T=${3:-92}
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
VB=$(python3 -c "print(int(($T*8e6*0.985/$DUR - 128e3)/1000))")
echo "duration $DUR s -> video bitrate ${VB}k"
cd "$(dirname "$OUT")"
ffmpeg -v error -y -i "$IN" -c:v libx264 -preset medium -b:v ${VB}k -pass 1 -passlogfile enc2p -an -f mp4 /dev/null &&
ffmpeg -v error -y -i "$IN" -c:v libx264 -preset medium -b:v ${VB}k -maxrate $((VB*2))k -bufsize $((VB*4))k -pass 2 -passlogfile enc2p -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$OUT"
rm -f enc2p*; ls -la "$OUT"
