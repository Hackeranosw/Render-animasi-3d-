#!/usr/bin/env bash
set -euo pipefail

echo "=== [1/3] Install FFmpeg & library Chromium untuk headless render di Codespaces ==="
if command -v apt-get >/dev/null 2>&1; then
  sudo apt-get update -qq
  sudo apt-get install -y -qq --no-install-recommends \
    ffmpeg \
    libnss3 \
    libatk1.0-0 \
    libatk-bridge2.0-0 \
    libcups2 \
    libdrm2 \
    libxkbcommon0 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxrandr2 \
    libgbm1 \
    libasound2t64 \
    libpango-1.0-0 \
    libcairo2 \
    libxshmfence1 \
    fonts-liberation
fi

echo "=== [2/3] Install dependency Node.js (npm install) ==="
npm install

echo "=== [3/3] Pastikan browser headless Remotion siap ==="
npx remotion browser ensure

echo "Setup Codespaces selesai! Jalankan 'npm run render:codespace' atau 'npm run studio'."
