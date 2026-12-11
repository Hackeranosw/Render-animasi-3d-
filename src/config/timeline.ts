export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;

/**
 * Durasi asli voiceover.mp3 = 140.434250 detik (diukur via ffprobe).
 * 140.434250 * 30 fps = 4213.0275 -> dibulatkan ke atas menjadi 4214 frame (140.47 detik)
 * agar audio tidak pernah terpotong di akhir.
 */
export const AUDIO_DURATION_SECONDS = 140.43425;
export const TOTAL_DURATION_IN_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * VIDEO_FPS); // 4214

export interface ShotDefinition {
  id: number;
  name: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  durationInFrames: number;
  voCue: string;
}

const secToFrame = (sec: number) => Math.round(sec * VIDEO_FPS);

const RAW_SHOTS: Array<{id: number; name: string; startSec: number; endSec: number; voCue: string}> = [
  {
    id: 1,
    name: 'Pembuka — Lapangan Kosong & Tiang Bendera',
    startSec: 0,
    endSec: 8,
    voCue: 'Pernahkah kamu membayangkan sebuah sekolah yang masih mengadakan upacara bendera...',
  },
  {
    id: 2,
    name: 'Desa Terpencil Jawa Barat — 00:00 Malam Jumat',
    startSec: 8,
    endSec: 22,
    voCue: 'Kejadian aneh ini berasal dari sebuah desa terpencil di Jawa Barat... pukul 12 malam...',
  },
  {
    id: 3,
    name: 'Warga Menatap Sekolah Tua dari Jauh',
    startSec: 22,
    endSec: 31,
    voCue: 'Awalnya, tidak ada seorang pun yang berani mendekati sekolah tersebut... penjaga baru bernama Raka...',
  },
  {
    id: 4,
    name: 'Raka Masuk Gerbang & Keliling Koridor',
    startSec: 31,
    endSec: 35,
    voCue: 'Pada malam pertamanya, Raka sedang berkeliling memeriksa setiap ruangan.',
  },
  {
    id: 5,
    name: 'Lonceng Berbunyi dari Arah Lapangan',
    startSec: 35,
    endSec: 39,
    voCue: 'Tiba-tiba, terdengar suara lonceng dari arah lapangan sekolah.',
  },
  {
    id: 6,
    name: 'Upacara Hantu di Tengah Kabut',
    startSec: 39,
    endSec: 62,
    voCue: 'Raka berjalan menuju lapangan... puluhan siswa berseragam putih abu-abu... guru memimpin upacara...',
  },
  {
    id: 7,
    name: 'Guru Menoleh & Membentak Raka',
    startSec: 62,
    endSec: 72,
    voCue: 'Belum sempat Raka pergi, guru tersebut menoleh... "Hei, kamu yang berdiri di belakang!"',
  },
  {
    id: 8,
    name: 'Raka Lari ke Ruang Guru & Kunci Pintu',
    startSec: 72,
    endSec: 77,
    voCue: 'Raka langsung ketakutan. Ia berlari menuju ruang guru dan mengunci pintunya.',
  },
  {
    id: 9,
    name: 'Album Foto Lama — Wajah Raka 20 Tahun Lalu',
    startSec: 77,
    endSec: 105,
    voCue: 'Dengan tangan gemetar... menemukan album foto lama... Raka melihat wajahnya sendiri...',
  },
  {
    id: 10,
    name: 'Peluit, Pengeras Suara & Bisikan di Balik Pintu',
    startSec: 105,
    endSec: 124,
    voCue: 'Tiba-tiba suara peluit kembali terdengar... "Perhatian!"... bayangan di celah pintu... "Raka..."',
  },
  {
    id: 11,
    name: 'Pagi Hari — Sekolah Kosong, Raka Hilang',
    startSec: 124,
    endSec: 131,
    voCue: 'Sejak malam itu, Raka tidak pernah terlihat lagi. Namun, warga desa masih sering mendengar...',
  },
  {
    id: 12,
    name: 'Penutup — Barisan Paling Belakang (Reveal Raka)',
    startSec: 131,
    endSec: TOTAL_DURATION_IN_FRAMES / VIDEO_FPS,
    voCue: 'Dan konon, sekarang ada satu siswa baru di barisan paling belakang... berseragam satpam biru tua...',
  },
];

export const SHOTS: ShotDefinition[] = RAW_SHOTS.map((s, idx) => {
  const startFrame = secToFrame(s.startSec);
  const endFrame = idx === RAW_SHOTS.length - 1 ? TOTAL_DURATION_IN_FRAMES : secToFrame(s.endSec);
  return {
    ...s,
    startFrame,
    endFrame,
    durationInFrames: endFrame - startFrame,
  };
});

export function getActiveShot(frame: number): {shot: ShotDefinition; localFrame: number} {
  for (const shot of SHOTS) {
    if (frame >= shot.startFrame && frame < shot.endFrame) {
      return {shot, localFrame: frame - shot.startFrame};
    }
  }
  const last = SHOTS[SHOTS.length - 1];
  return {shot: last, localFrame: Math.max(0, frame - last.startFrame)};
}
