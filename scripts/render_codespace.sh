#!/usr/bin/env bash
set -euo pipefail

# Skrip render penuh di GitHub Codespaces (tanpa GPU -> pakai --gl=swangle & dipecah 3 bagian)
mkdir -p out

if [ ! -d "node_modules" ] || ! command -v ffmpeg >/dev/null 2>&1; then
  echo "Dependency belum lengkap, menjalankan setup_codespace.sh terlebih dahulu..."
  bash scripts/setup_codespace.sh
fi

echo "=== [1/4] Render Bagian 1/3 (frame 0 - 1404) ==="
npx remotion render src/index.ts UpacaraTerakhir out/part1.mp4 \
  --frames=0-1404 --codec=h264 --pixel-format=yuv420p --crf=18 --gl=swangle --concurrency=4 --scale=0.6667

echo "=== [2/4] Render Bagian 2/3 (frame 1405 - 2809) ==="
npx remotion render src/index.ts UpacaraTerakhir out/part2.mp4 \
  --frames=1405-2809 --codec=h264 --pixel-format=yuv420p --crf=18 --gl=swangle --concurrency=4 --scale=0.6667

echo "=== [3/4] Render Bagian 3/3 (frame 2810 - 4213) ==="
npx remotion render src/index.ts UpacaraTerakhir out/part3.mp4 \
  --frames=2810-4213 --codec=h264 --pixel-format=yuv420p --crf=18 --gl=swangle --concurrency=4 --scale=0.6667

cat > out/parts.txt << 'EOF'
file 'part1.mp4'
file 'part2.mp4'
file 'part3.mp4'
EOF

echo "=== [4/4] Menggabungkan 3 bagian menjadi out/upacara-terakhir-final.mp4 ==="
ffmpeg -y -f concat -safe 0 -i out/parts.txt \
  -vf scale=1920:1080:flags=lanczos -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -b:a 192k -movflags +faststart \
  out/upacara-terakhir-final.mp4

echo "SELESAI! Download hasil video di: out/upacara-terakhir-final.mp4"
