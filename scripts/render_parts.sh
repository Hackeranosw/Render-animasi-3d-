#!/usr/bin/env bash
set -euo pipefail

# Render video panjang (4214 frame) dalam 3 bagian agar aman dari crash/RAM penuh
mkdir -p out

echo "=== Render Bagian 1/3 (frame 0 - 1404) ==="
npx remotion render src/index.ts UpacaraTerakhir out/part1.mp4 \
  --frames=0-1404 --codec=h264 --pixel-format=yuv420p --crf=18 --gl=angle

echo "=== Render Bagian 2/3 (frame 1405 - 2809) ==="
npx remotion render src/index.ts UpacaraTerakhir out/part2.mp4 \
  --frames=1405-2809 --codec=h264 --pixel-format=yuv420p --crf=18 --gl=angle

echo "=== Render Bagian 3/3 (frame 2810 - 4213) ==="
npx remotion render src/index.ts UpacaraTerakhir out/part3.mp4 \
  --frames=2810-4213 --codec=h264 --pixel-format=yuv420p --crf=18 --gl=angle

cat > out/parts.txt << 'EOF'
file 'part1.mp4'
file 'part2.mp4'
file 'part3.mp4'
EOF

echo "=== Menggabungkan 3 bagian menjadi out/upacara-terakhir-final.mp4 ==="
ffmpeg -y -f concat -safe 0 -i out/parts.txt \
  -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -b:a 192k -movflags +faststart \
  out/upacara-terakhir-final.mp4

echo "Selesai! Hasil: out/upacara-terakhir-final.mp4"
