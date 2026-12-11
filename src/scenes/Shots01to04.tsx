import React from 'react';
import {interpolate, Easing} from 'remotion';
import {CameraRig} from '../components/CameraRig';
import {Atmosphere} from '../components/effects/Atmosphere';
import {SchoolField} from '../components/environments/SchoolField';
import {VillageNight} from '../components/environments/VillageNight';
import {Corridor} from '../components/environments/CorridorAndOffice';
import {Raka} from '../components/characters/Raka';
import {Warga} from '../components/characters/Warga';

export interface ShotProps {
  localFrame: number;
  durationInFrames: number;
}

/**
 * SHOT 1 (00:00 - 00:08): Pembuka — lapangan sekolah kosong, tiang bendera tanpa bendera, kabut tipis.
 */
export const Shot01: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  const camZ = interpolate(localFrame, [0, durationInFrames], [9.5, 4.5], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(localFrame, [0, durationInFrames], [2.4, 3.2], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <CameraRig
        position={[0.8, camY, camZ]}
        lookAt={[0, 3.8, -6.5]}
        fov={42}
        frame={localFrame}
        handheldAmp={0.012}
      />
      <Atmosphere frame={localFrame} fogDensity={0.04} mistOpacity={0.14} />
      <SchoolField gateOpenAngle={0.15} />
    </>
  );
};

/**
 * SHOT 2 (00:08 - 00:22): Desa terpencil Jawa Barat malam Jumat, rumah gelap, jam menuju 00:00.
 */
export const Shot02: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  // Kamera dolly pelan melewati rumah gelap lalu fokus ke jam dinding menunjuk 00:00
  const camX = interpolate(localFrame, [0, durationInFrames], [1.2, -0.75], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const camZ = interpolate(localFrame, [0, durationInFrames], [9.2, 5.1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const lookX = interpolate(localFrame, [0, durationInFrames], [0, -1.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const clockProgress = interpolate(localFrame, [90, 240], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <>
      <CameraRig
        position={[camX, 2.0, camZ]}
        lookAt={[lookX, 1.85, 2.2]}
        fov={40}
        frame={localFrame}
        handheldAmp={0.014}
      />
      <Atmosphere frame={localFrame} fogDensity={0.036} mistOpacity={0.12} />
      <VillageNight clockProgress={clockProgress} />
    </>
  );
};

/**
 * SHOT 3 (00:22 - 00:31): Warga dari jauh menatap sekolah tua, nggak ada yang berani mendekat.
 */
export const Shot03: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  const camX = interpolate(localFrame, [0, durationInFrames], [-3.2, -1.6], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });
  const gateCreak = 0.18 + Math.sin(localFrame * 0.04) * 0.06;

  return (
    <>
      <CameraRig
        position={[camX, 1.85, 19.5]}
        lookAt={[0, 2.1, -6]}
        fov={38}
        frame={localFrame}
        handheldAmp={0.016}
      />
      <Atmosphere frame={localFrame} fogDensity={0.032} mistOpacity={0.15} />
      <SchoolField gateOpenAngle={gateCreak} />
      {/* 3 warga berdiri di kejauhan luar gerbang menatap sekolah */}
      <Warga position={[-2.1, 0, 15.8]} rotation={[0, Math.PI - 0.12, 0]} />
      <Warga position={[-0.7, 0, 16.4]} rotation={[0, Math.PI + 0.05, 0]} shirtColor="#253035" />
      <Warga position={[1.4, 0, 16.0]} rotation={[0, Math.PI + 0.18, 0]} shirtColor="#302b27" />
    </>
  );
};

/**
 * SHOT 4 (00:31 - 00:35): Raka penjaga baru masuk gerbang, keliling koridor pakai senter.
 */
export const Shot04: React.FC<ShotProps> = ({localFrame, durationInFrames}) => {
  const rakaZ = interpolate(localFrame, [0, durationInFrames], [6.5, 1.5], {
    easing: Easing.inOut(Easing.quad),
    extrapolateRight: 'clamp',
  });
  const sweepY = Math.sin(localFrame * 0.07) * 0.35;
  const lampSwing = Math.sin(localFrame * 0.05) * 0.06;

  return (
    <>
      <CameraRig
        position={[1.3, 1.65, rakaZ + 3.4]}
        lookAt={[0, 1.4, rakaZ - 2.0]}
        fov={42}
        frame={localFrame}
        handheldAmp={0.022}
      />
      <Atmosphere frame={localFrame} fogDensity={0.055} mistOpacity={0.14} spread={14} />
      <Corridor lampSwing={lampSwing} />
      <Raka
        position={[0, 0, rakaZ]}
        rotation={[0, Math.PI + sweepY * 0.25, 0]}
        walkPhase={localFrame * 0.22}
        walkAmp={0.42}
        headTurnY={sweepY}
        hasFlashlight
        flashlightPitch={Math.sin(localFrame * 0.09) * 0.08}
      />
    </>
  );
};
