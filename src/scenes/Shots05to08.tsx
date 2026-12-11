import React from 'react';
import {interpolate, Easing} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {Atmosphere} from '../components/effects/Atmosphere';
import {Corridor, TeachersRoom} from '../components/environments/CorridorAndOffice';
import {SchoolField} from '../components/environments/SchoolField';
import {Raka} from '../components/characters/Raka';
import {GuruHantu} from '../components/characters/GuruHantu';
import {BarisanSiswa} from '../components/characters/SiswaHantu';
import {ShotProps} from './Shots01to04';

/**
 * SHOT 5 (00:35 - 00:39): Lonceng berbunyi dari arah lapangan, Raka berhenti dan menoleh.
 */
export const Shot05: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // Raka langsung berhenti dan menoleh cepat ke arah kanan (lapangan)
  const headTurn = interpolate(localFrame, [8, 32], [0, -0.95], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(localFrame, [0, durationInFrames], [3.6, 2.7], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <CameraRig
        position={[-0.9, 1.68, camZ]}
        lookAt={[0.1, 1.55, 0.5]}
        fov={36}
        frame={localFrame}
        handheldAmp={0.02}
      />
      <Atmosphere frame={localFrame} fogDensity={0.05} mistOpacity={0.14} spread={14} />
      <Corridor lampSwing={Math.sin(localFrame * 0.12) * 0.08} />
      <Raka
        position={[0, 0, 0.8]}
        rotation={[0, Math.PI, 0]}
        walkAmp={0}
        headTurnY={headTurn}
        hasFlashlight
        breathing={localFrame * 0.12}
        breathingAmp={0.02}
      />
    </>
  );
};

/**
 * SHOT 6 (00:39 - 01:02): Raka jalan ke lapangan, langkahnya terhenti: puluhan siswa berbaris di kabut, guru memimpin upacara.
 */
export const Shot06: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // 0..160 frame (0..5.3s): Raka berjalan maju ke tepi lapangan, lalu berhenti mendadak
  const rakaZ = interpolate(localFrame, [0, 160], [10.5, 6.2], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isWalking = localFrame < 158;

  // Kamera perlahan melayang dari belakang bahu Raka menuju wide-reveal barisan siswa + guru di kabut
  const camX = interpolate(localFrame, [0, 180, durationInFrames], [1.4, 2.8, -2.4], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(localFrame, [0, 200, durationInFrames], [1.75, 2.3, 3.1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(localFrame, [0, 200, durationInFrames], [12.8, 9.2, 4.6], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <CameraRig
        position={[camX, camY, camZ]}
        lookAt={[0, 1.5, -3.8]}
        fov={40}
        frame={localFrame}
        handheldAmp={0.015}
      />
      <Atmosphere frame={localFrame} fogDensity={0.048} mistOpacity={0.2} />
      <SchoolField gateOpenAngle={0.35} />

      {/* Raka berdiri terpaku di tepi lapangan */}
      <Raka
        position={[0.6, 0, rakaZ]}
        rotation={[0, Math.PI, 0]}
        walkPhase={localFrame * 0.2}
        walkAmp={isWalking ? 0.4 : 0}
        hasFlashlight
        flashlightIntensity={7.0}
        breathing={localFrame * 0.14}
        breathingAmp={0.022}
      />

      {/* Puluhan siswa hantu berbaris rapi */}
      <BarisanSiswa frame={localFrame} position={[0, 0, -1.8]} rows={4} cols={7} />

      {/* Guru hantu memimpin upacara di depan tiang bendera */}
      <GuruHantu
        position={[0, 0, -5.2]}
        rotation={[0, 0, 0]}
        flagWavePhase={localFrame * 0.12}
        holdingFlag
      />
    </>
  );
};

/**
 * SHOT 7 (01:02 - 01:12): Guru menoleh pelan ke arah Raka, close-up wajah pucat, bentak "Hei! Kamu yang berdiri di belakang!".
 */
export const Shot07: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // Menoleh pelan lalu mengunci tatapan tajam ke kamera
  const headTurn = interpolate(localFrame, [0, 48], [-0.85, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Push-in close-up dramatis ke wajah pucat guru
  const camZ = interpolate(localFrame, [0, durationInFrames], [-2.5, -3.85], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  // Mulut terbuka saat membentak (mulai sekitar detik ke-5 lokal = 01:07)
  const jawOpen =
    localFrame > 135 && localFrame < 275
      ? Math.abs(Math.sin(localFrame * 0.42)) * 0.9
      : 0;

  return (
    <>
      <CameraRig
        position={[0, 1.84, camZ]}
        lookAt={[0, 1.86, -5.2]}
        fov={35}
        frame={localFrame}
        handheldAmp={localFrame > 140 ? 0.025 : 0.012}
      />
      <Atmosphere frame={localFrame} fogDensity={0.06} mistOpacity={0.22} />
      <SchoolField />
      <BarisanSiswa frame={localFrame} position={[0, 0, -1.8]} rows={4} cols={7} />
      <GuruHantu
        position={[0, 0, -5.2]}
        rotation={[0, 0, 0]}
        headTurnY={headTurn}
        flagWavePhase={localFrame * 0.14}
        jawOpen={jawOpen}
      />
      {/* Cahaya bawah wajah dingin untuk kesan horor close-up */}
      <pointLight position={[0, 1.35, -4.3]} intensity={2.4} distance={4} color="#7eb9c7" />
    </>
  );
};

/**
 * SHOT 8 (01:12 - 01:17): Raka lari ke ruang guru, kunci pintu, napas ngos-ngosan.
 */
export const Shot08: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // 0..75f: Raka berlari masuk ruang guru; 75..100f: membanting pintu; 100..150f: terengah-engah
  const rakaZ = interpolate(localFrame, [0, 75], [-4.5, -2.2], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const doorAngle = interpolate(localFrame, [68, 86], [1.25, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isRunning = localFrame < 74;

  // Kamera goyang lebih kencang saat lari & saat pintu terbanting
  const slamShake = localFrame >= 84 && localFrame <= 96 ? 0.065 : isRunning ? 0.035 : 0.018;

  void durationInFrames;

  return (
    <>
      <CameraRig
        position={[1.35, 1.55, 0.35]}
        lookAt={[0, 1.3, -2.8]}
        fov={44}
        frame={localFrame}
        handheldAmp={slamShake}
      />
      <Atmosphere frame={localFrame} fogDensity={0.04} mistOpacity={0.08} spread={10} />
      <TeachersRoom doorClosedAngle={doorAngle} />
      <Raka
        position={[0.1, 0, rakaZ]}
        rotation={[0, Math.PI, 0]}
        walkPhase={localFrame * 0.45}
        walkAmp={isRunning ? 0.85 : 0}
        breathing={localFrame * 0.38}
        breathingAmp={0.045}
        hasFlashlight
        flashlightIntensity={5.5}
      />
    </>
  );
};
