import React from 'react';
import {interpolate, Easing} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {Atmosphere} from '../components/effects/Atmosphere';
import {TeachersRoom} from '../components/environments/CorridorAndOffice';
import {AlbumFoto} from '../components/environments/AlbumFoto';
import {SchoolField} from '../components/environments/SchoolField';
import {Raka} from '../components/characters/Raka';
import {GuruHantu} from '../components/characters/GuruHantu';
import {BarisanSiswa} from '../components/characters/SiswaHantu';
import {Warga} from '../components/characters/Warga';
import {THEME} from '../config/theme';
import {ShotProps} from './Shots01to04';

/**
 * SHOT 9 (01:17 - 01:45): Raka buka lemari, nemu album foto, buka halaman demi halaman,
 * foto upacara 20 tahun lalu, zoom perlahan ke satu wajah yang mirip Raka.
 */
export const Shot09: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // 0..220f: buka lemari & ambil album; 220..520f: buka halaman demi halaman; 520..840f: zoom in ekstrem ke wajah Raka di foto
  const cabinetAngle = interpolate(localFrame, [20, 120], [0, 1.35], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pageFlip = interpolate(localFrame, [220, 440], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Kamera bergeser dari lemari -> meja album -> zoom rapat ke wajah Raka pada halaman kanan album
  const camX = interpolate(localFrame, [0, 220, 520, durationInFrames], [1.6, 0.55, 0.62, 0.62], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(localFrame, [0, 220, 520, durationInFrames], [1.65, 1.55, 1.24, 1.07], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(localFrame, [0, 220, 520, durationInFrames], [0.2, 1.35, 0.98, 0.9], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  const lookX = interpolate(localFrame, [0, 220, 520, durationInFrames], [2.4, 0.58, 0.62, 0.62], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const lookY = interpolate(localFrame, [0, 220, 520, durationInFrames], [1.35, 0.88, 0.87, 0.87], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const lookZ = interpolate(localFrame, [0, 220, 520, durationInFrames], [-1.0, 0.8, 0.84, 0.86], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <CameraRig
        position={[camX, camY, camZ]}
        lookAt={[lookX, lookY, lookZ]}
        fov={36}
        frame={localFrame}
        handheldAmp={localFrame > 520 ? 0.008 : 0.016}
      />
      <Atmosphere frame={localFrame} fogDensity={0.035} mistOpacity={0.07} spread={10} />
      <TeachersRoom doorClosedAngle={0} cabinetOpenAngle={cabinetAngle} />
      <AlbumFoto position={[0.4, 0.86, 0.8]} pageFlipProgress={pageFlip} />

      {/* Cahaya senter kuning pucat menyorot langsung ke album foto */}
      <pointLight
        position={[0.55, 1.5, 0.95]}
        intensity={3.6}
        distance={5}
        color={THEME.colors.flashlight}
      />

      <Raka
        position={[-0.45, 0, 1.35]}
        rotation={[0, 2.4, 0]}
        hasFlashlight
        flashlightIntensity={4.5}
        breathing={localFrame * 0.25}
        breathingAmp={0.03}
      />
    </>
  );
};

/**
 * SHOT 10 (01:45 - 02:04): Peluit bunyi, suara guru dari pengeras suara, Raka menoleh ke pintu,
 * bayangan di bawah celah pintu, bisikan "Raka...".
 */
export const Shot10: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // Raka menoleh pelan ke pintu ruang guru
  const rakaHead = interpolate(localFrame, [15, 75], [0.6, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Bayangan kaki muncul perlahan di bawah celah pintu mulai frame 260 (~detik 8.6 lokal = 01:53.6)
  const shadowProgress = interpolate(localFrame, [260, 380], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Kamera turun rendah (low-angle) mendekati celah bawah pintu saat bisikan "Raka..."
  const camY = interpolate(localFrame, [0, 240, durationInFrames], [1.45, 0.85, 0.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(localFrame, [0, 240, durationInFrames], [0.9, -0.6, -1.75], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const lookY = interpolate(localFrame, [0, 240, durationInFrames], [1.3, 0.55, 0.14], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <CameraRig
        position={[0.35, camY, camZ]}
        lookAt={[0, lookY, -3.4]}
        fov={38}
        frame={localFrame}
        handheldAmp={0.018}
      />
      <Atmosphere frame={localFrame} fogDensity={0.045} mistOpacity={0.1} spread={10} />
      <TeachersRoom
        doorClosedAngle={0}
        cabinetOpenAngle={1.35}
        shadowUnderDoorProgress={shadowProgress}
      />
      <Raka
        position={[-0.75, 0, -0.4]}
        rotation={[0, Math.PI, 0]}
        headTurnY={rakaHead}
        hasFlashlight
        flashlightIntensity={4.0}
        breathing={localFrame * 0.32}
        breathingAmp={0.035}
      />
    </>
  );
};

/**
 * SHOT 11 (02:04 - 02:11): Pagi hari, sekolah kosong, Raka nggak ada, warga lewat sambil merinding.
 */
export const Shot11: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  const wargaX = interpolate(localFrame, [0, durationInFrames], [-7.5, 6.5], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });
  const camX = interpolate(localFrame, [0, durationInFrames], [-2.2, 2.2], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <color attach="background" args={[THEME.colors.morningSky]} />
      <CameraRig
        position={[camX, 2.1, 18.5]}
        lookAt={[0, 2.2, -5]}
        fov={40}
        frame={localFrame}
        handheldAmp={0.01}
      />
      <Atmosphere
        frame={localFrame}
        fogColor={THEME.colors.fogMorning}
        fogDensity={0.022}
        mistOpacity={0.09}
      />
      <SchoolField isMorning gateOpenAngle={0.4} />
      {/* Dua warga lewat depan gerbang sambil menoleh cemas ke arah lapangan */}
      <Warga
        position={[wargaX, 0, 14.5]}
        rotation={[0, Math.PI / 2 - 0.35, 0]}
        walkPhase={localFrame * 0.22}
        walkAmp={0.45}
        shirtColor="#4d5c59"
      />
      <Warga
        position={[wargaX - 1.3, 0, 15.1]}
        rotation={[0, Math.PI / 2 - 0.4, 0]}
        walkPhase={localFrame * 0.22 + 1.2}
        walkAmp={0.45}
        shirtColor="#5a5045"
      />
    </>
  );
};

/**
 * SHOT 12 (02:11 - 02:20.47): Penutup — malam, upacara hantu lagi, kamera pelan ke barisan paling belakang,
 * reveal siswa berseragam satpam biru tua (Raka) yang menoleh ke kamera, fade to black.
 */
export const Shot12: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // Kamera dolly perlahan mendekati barisan paling belakang tengah (posisi Raka di z = -1.8 + 3 * 1.35 = 2.25)
  const rakaSlotZ = -1.8 + 3 * 1.35; // 2.25
  const camZ = interpolate(localFrame, [0, durationInFrames - 45], [7.8, 3.65], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(localFrame, [0, durationInFrames - 45], [2.45, 1.72], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  // Di 40% akhir, Raka (berseragam satpam biru tua) perlahan menoleh 180° ke arah kamera!
  const rakaHeadTurn = interpolate(
    localFrame,
    [Math.round(durationInFrames * 0.48), Math.round(durationInFrames * 0.78)],
    [0, Math.PI],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  return (
    <>
      <CameraRig
        position={[0, camY, camZ]}
        lookAt={[0, 1.62, rakaSlotZ]}
        fov={38}
        frame={localFrame}
        handheldAmp={0.012}
      />
      <Atmosphere frame={localFrame} fogDensity={0.05} mistOpacity={0.22} />
      <SchoolField gateOpenAngle={0.25} />

      {/* Guru hantu di kejauhan memimpin upacara */}
      <GuruHantu
        position={[0, 0, -5.2]}
        rotation={[0, 0, 0]}
        flagWavePhase={localFrame * 0.12}
        holdingFlag
      />

      {/* Barisan siswa dengan Raka berseragam satpam biru tua di barisan paling belakang */}
      <BarisanSiswa
        frame={localFrame}
        position={[0, 0, -1.8]}
        rows={4}
        cols={7}
        includeRakaAtBack
        rakaHeadTurnY={rakaHeadTurn}
      />

      {/* Rim light dingin khusus menyorot seragam biru tua & wajah Raka saat menoleh */}
      <pointLight
        position={[0.6, 2.2, rakaSlotZ + 1.1]}
        intensity={2.4}
        distance={5}
        color="#6fb3c2"
      />
    </>
  );
};
