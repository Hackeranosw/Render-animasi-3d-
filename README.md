# Upacara Terakhir — Remotion + Three.js (GitHub Codespaces Ready)

Project animasi 3D horor **16:9 · 1920×1080 · 30 fps · 4.214 frame (140,47 detik)**, siap diekstrak langsung ke root repository branch `main` dan di-render di **GitHub Codespaces**.

## Cara Pakai di GitHub Codespaces (`main`)

### 1. Ekstrak ke Root Repo (`main`)
Upload `upacara-terakhir-codespace.zip` ke Codespace kamu, lalu jalankan di terminal root repo:
```bash
unzip -o upacara-terakhir-codespace.zip
```
Struktur `.devcontainer/devcontainer.json`, `package.json`, `src/`, `public/`, dan `scripts/` langsung jatuh di root repo.

### 2. Setup Otomatis (FFmpeg + Library Chromium + npm)
- Jika kamu push ke branch `main` lalu buat Codespace baru, `.devcontainer/devcontainer.json` akan otomatis menjalankan setup.
- Jika kamu ekstrak di Codespace yang **sudah berjalan**, cukup jalankan sekali:
```bash
npm run setup:codespace
```

### 3. Cek Frame Sampel Cepat (Opsional)
```bash
npm run preview:f60
npm run preview:f1500
npm run preview:f4050
```
Hasilnya muncul di folder `out/` (klik file PNG di sidebar VS Code Codespaces untuk melihat).

### 4. Render Full ke MP4 di Codespaces
Jalankan 1 perintah ini (otomatis render 3 bagian dengan `--gl=swangle` agar aman dari RAM penuh, lalu digabung FFmpeg menjadi H.264 `yuv420p` CRF 18):
```bash
npm run render:codespace
```
Hasil akhir tersimpan di **`out/upacara-terakhir-final.mp4`** — klik kanan file-nya di sidebar Codespaces → **Download**.

### 5. Preview Interaktif (Remotion Studio)
```bash
npm run studio
```
Port `3000` sudah di-forward otomatis oleh `.devcontainer/devcontainer.json`.

## Catatan Penting
- **Audio**: `public/voiceover.mp3` sudah terpasang. Folder `public/sfx/` berisi 32 placeholder `.mp3` hening—tinggal timpa dengan file SFX horor kamu sebelum render.
- **Post-Processing**: `enablePostProcessing` di `src/config/theme.ts` di-set `false` sebagai default agar render software WebGL (`swangle`) di Codespaces jauh lebih cepat dan tidak crash (kabut 3D, cahaya senter volumetrik, vignette, dan film grain 3% tetap aktif). Ubah ke `true` jika memakai mesin dengan GPU.
- **Push ke `main`**: `.gitignore` sudah mengecualikan `node_modules/` dan `out/` agar commit ke branch `main` tetap ringan.
