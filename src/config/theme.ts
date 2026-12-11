/**
 * Pusat pengaturan teks, palet warna, dan efek visual.
 * Ubah file ini untuk mengganti judul, palet warna, atau mengaktifkan post-processing GPU.
 */
export const THEME = {
  // Teks judul & kredit yang tampil di layar
  title: 'UPACARA TERAKHIR',
  subtitle: 'Desa Terpencil, Jawa Barat — Malam Jumat, 00:00',
  endQuote: 'Namanya... Raka.',

  // Palet warna sinematik horor lokal (biru kehijauan dingin + kuning senter pucat)
  colors: {
    nightSky: '#040b10',
    morningSky: '#586e75',
    fogNight: '#091820',
    fogMorning: '#7b8f94',
    moonKey: '#5e9cb0',
    rimTeal: '#287a8c',
    fillCold: '#0d2630',
    flashlight: '#f5e2a8',
    dangerRed: '#8f1d1d',

    // Warna konsisten karakter
    rakaShirt: '#10243d', // Seragam satpam biru tua
    rakaPants: '#0a1524',
    rakaSkin: '#cfa484',
    rakaHair: '#111318',
    rakaGhostSkin: '#9eb2b0',

    guruSafari: '#4b5246', // Kemeja safari lama
    guruPants: '#232826',
    guruSkin: '#c7d6d4', // Wajah pucat

    siswaShirt: '#c4cdd1', // Putih abu-abu
    siswaPants: '#49545e',
    siswaSkin: '#b7c7c5',

    flagRed: '#9e1c1c',
    flagWhite: '#d8dedb',
  },

  // Efek visual
  effects: {
    // Default false agar render CPU/SwiftShader di GitHub Codespaces jauh lebih cepat & anti-crash.
    // Ubah ke true jika render di komputer lokal dengan GPU dedicated.
    enablePostProcessing: false,
    bloomIntensity: 0.45,
    bloomThreshold: 0.72,
    enableDOF: true,
    vignetteOpacity: 0.72,
    filmGrainOpacity: 0, // 3% film grain
  },

  // Audio master toggle
  audio: {
    enableVoiceover: true,
    voiceoverVolume: 1.0,
    enableSfx: true,
    sfxMasterMultiplier: 1.0, // Semua SFX sudah diatur 0.25-0.35 di sfx.ts
  },
} as const;
