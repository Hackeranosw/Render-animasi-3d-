import React from 'react';
import * as THREE from 'three';
import {THEME} from '../../config/theme';

export interface RakaProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  walkPhase?: number; // Fase jalan/lari deterministik (radian)
  walkAmp?: number; // 0 = diam, 0.45 = jalan, 0.85 = lari
  headTurnY?: number;
  headTiltX?: number;
  hasFlashlight?: boolean;
  flashlightIntensity?: number;
  flashlightPitch?: number;
  breathing?: number; // Fase napas (radian)
  breathingAmp?: number;
  isGhost?: boolean; // True pada Shot 12 saat sudah jadi bagian upacara
}

/**
 * Karakter tetap: Raka
 * Pemuda 20-an, seragam satpam biru tua, rambut hitam pendek, bawa senter kuning pucat.
 */
export const Raka: React.FC<RakaProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  walkPhase = 0,
  walkAmp = 0,
  headTurnY = 0,
  headTiltX = 0,
  hasFlashlight = true,
  flashlightIntensity = 6.5,
  flashlightPitch = -0.06,
  breathing = 0,
  breathingAmp = 0.015,
  isGhost = false,
}) => {
  const legL = Math.sin(walkPhase) * walkAmp;
  const legR = -Math.sin(walkPhase) * walkAmp;
  const armL = -Math.sin(walkPhase) * walkAmp * 0.7;
  const bobY = Math.abs(Math.sin(walkPhase)) * walkAmp * 0.08;
  const breathY = Math.sin(breathing) * breathingAmp;

  const skinColor = isGhost ? THEME.colors.rakaGhostSkin : THEME.colors.rakaSkin;

  return (
    <group position={[position[0], position[1] + bobY, position[2]]} rotation={rotation}>
      {/* Kaki Kiri */}
      <group position={[-0.12, 0.84, 0]} rotation={[legL, 0, 0]}>
        <mesh position={[0, -0.4, 0]} castShadow>
          <boxGeometry args={[0.16, 0.82, 0.17]} />
          <meshStandardMaterial color={THEME.colors.rakaPants} roughness={0.85} />
        </mesh>
        {/* Sepatu boot satpam */}
        <mesh position={[0, -0.8, 0.04]} castShadow>
          <boxGeometry args={[0.17, 0.12, 0.27]} />
          <meshStandardMaterial color="#0b0c0e" roughness={0.45} metalness={0.2} />
        </mesh>
      </group>

      {/* Kaki Kanan */}
      <group position={[0.12, 0.84, 0]} rotation={[legR, 0, 0]}>
        <mesh position={[0, -0.4, 0]} castShadow>
          <boxGeometry args={[0.16, 0.82, 0.17]} />
          <meshStandardMaterial color={THEME.colors.rakaPants} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.8, 0.04]} castShadow>
          <boxGeometry args={[0.17, 0.12, 0.27]} />
          <meshStandardMaterial color="#0b0c0e" roughness={0.45} metalness={0.2} />
        </mesh>
      </group>

      {/* Badan / Torso — Seragam Satpam Biru Tua */}
      <group position={[0, 1.2 + breathY, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.46, 0.68, 0.24]} />
          <meshStandardMaterial color={THEME.colors.rakaShirt} roughness={0.78} />
        </mesh>
        {/* Kerah seragam */}
        <mesh position={[0, 0.35, 0.02]}>
          <boxGeometry args={[0.24, 0.08, 0.18]} />
          <meshStandardMaterial color="#0b1a2e" roughness={0.8} />
        </mesh>
        {/* Sabuk hitam + gesper perak */}
        <mesh position={[0, -0.29, 0]}>
          <boxGeometry args={[0.48, 0.07, 0.26]} />
          <meshStandardMaterial color="#0d0e11" roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.29, 0.135]}>
          <boxGeometry args={[0.09, 0.06, 0.02]} />
          <meshStandardMaterial color="#a6b2bd" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Lencana satpam di dada kiri */}
        <mesh position={[0.12, 0.14, 0.125]}>
          <boxGeometry args={[0.06, 0.075, 0.015]} />
          <meshStandardMaterial color="#b8c4cf" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Saku dada */}
        <mesh position={[-0.12, 0.12, 0.125]}>
          <boxGeometry args={[0.11, 0.12, 0.012]} />
          <meshStandardMaterial color="#0d1f35" roughness={0.8} />
        </mesh>

        {/* Kepala */}
        <group position={[0, 0.54, 0]} rotation={[headTiltX, headTurnY, 0]}>
          {/* Leher */}
          <mesh position={[0, -0.14, 0]}>
            <cylinderGeometry args={[0.075, 0.085, 0.14, 12]} />
            <meshStandardMaterial color={skinColor} roughness={0.75} />
          </mesh>
          {/* Wajah */}
          <mesh castShadow>
            <boxGeometry args={[0.26, 0.3, 0.25]} />
            <meshStandardMaterial color={skinColor} roughness={0.72} />
          </mesh>
          {/* Rambut hitam pendek rapi */}
          <mesh position={[0, 0.11, -0.01]} castShadow>
            <boxGeometry args={[0.28, 0.13, 0.27]} />
            <meshStandardMaterial color={THEME.colors.rakaHair} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.04, -0.125]}>
            <boxGeometry args={[0.27, 0.22, 0.05]} />
            <meshStandardMaterial color={THEME.colors.rakaHair} roughness={0.9} />
          </mesh>
          {/* Mata */}
          <mesh position={[-0.06, 0.02, 0.128]}>
            <boxGeometry args={[0.042, 0.024, 0.01]} />
            <meshStandardMaterial color={isGhost ? '#090e10' : '#14171c'} roughness={0.3} />
          </mesh>
          <mesh position={[0.06, 0.02, 0.128]}>
            <boxGeometry args={[0.042, 0.024, 0.01]} />
            <meshStandardMaterial color={isGhost ? '#090e10' : '#14171c'} roughness={0.3} />
          </mesh>
          {/* Alis */}
          <mesh position={[-0.06, 0.055, 0.128]}>
            <boxGeometry args={[0.055, 0.014, 0.01]} />
            <meshStandardMaterial color={THEME.colors.rakaHair} roughness={0.9} />
          </mesh>
          <mesh position={[0.06, 0.055, 0.128]}>
            <boxGeometry args={[0.055, 0.014, 0.01]} />
            <meshStandardMaterial color={THEME.colors.rakaHair} roughness={0.9} />
          </mesh>
        </group>

        {/* Lengan Kiri */}
        <group position={[-0.31, 0.24, 0]} rotation={[armL, 0, 0.06]}>
          <mesh position={[0, -0.26, 0]} castShadow>
            <boxGeometry args={[0.13, 0.56, 0.14]} />
            <meshStandardMaterial color={THEME.colors.rakaShirt} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.56, 0]}>
            <boxGeometry args={[0.1, 0.12, 0.1]} />
            <meshStandardMaterial color={skinColor} roughness={0.75} />
          </mesh>
        </group>

        {/* Lengan Kanan + Senter */}
        <group
          position={[0.31, 0.24, 0]}
          rotation={[hasFlashlight ? -1.15 + flashlightPitch : -armL, 0, -0.06]}
        >
          <mesh position={[0, -0.26, 0]} castShadow>
            <boxGeometry args={[0.13, 0.56, 0.14]} />
            <meshStandardMaterial color={THEME.colors.rakaShirt} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.56, 0]}>
            <boxGeometry args={[0.1, 0.12, 0.1]} />
            <meshStandardMaterial color={skinColor} roughness={0.75} />
          </mesh>

          {hasFlashlight && (
            <group position={[0, -0.62, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
              {/* Bodi senter */}
              <mesh>
                <cylinderGeometry args={[0.032, 0.025, 0.22, 12]} />
                <meshStandardMaterial color="#1a1f24" metalness={0.7} roughness={0.35} />
              </mesh>
              {/* Lensa senter menyala kuning pucat */}
              <mesh position={[0, 0.115, 0]}>
                <cylinderGeometry args={[0.036, 0.036, 0.015, 12]} />
                <meshStandardMaterial
                  color={THEME.colors.flashlight}
                  emissive={THEME.colors.flashlight}
                  emissiveIntensity={3.2}
                />
              </mesh>
              {/* Cahaya point light lokal + kerucut volumetrik senter */}
              <pointLight
                position={[0, 0.25, 0]}
                intensity={flashlightIntensity}
                distance={14}
                decay={1.8}
                color={THEME.colors.flashlight}
              />
              <mesh position={[0, 2.35, 0]} rotation={[Math.PI, 0, 0]}>
                <coneGeometry args={[1.15, 4.4, 24, 1, true]} />
                <meshBasicMaterial
                  color={THEME.colors.flashlight}
                  transparent
                  opacity={0.11}
                  depthWrite={false}
                  side={THREE.DoubleSide}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
};
