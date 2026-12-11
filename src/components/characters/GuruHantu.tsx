import React from 'react';
import {THEME} from '../../config/theme';

export interface GuruHantuProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  headTurnY?: number;
  headTiltX?: number;
  flagWavePhase?: number;
  holdingFlag?: boolean;
  jawOpen?: number; // 0 - 1 saat membentak
}

/**
 * Karakter tetap: Guru Hantu
 * Pria kurus tinggi, wajah pucat, mata cekung gelap, kemeja safari lama, pegang bendera Merah Putih.
 */
export const GuruHantu: React.FC<GuruHantuProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  headTurnY = 0,
  headTiltX = 0,
  flagWavePhase = 0,
  holdingFlag = true,
  jawOpen = 0,
}) => {
  const flagSegments = 6;

  return (
    <group position={position} rotation={rotation}>
      {/* Kaki kurus panjang */}
      <mesh position={[-0.1, 0.46, 0]} castShadow>
        <boxGeometry args={[0.13, 0.92, 0.14]} />
        <meshStandardMaterial color={THEME.colors.guruPants} roughness={0.9} />
      </mesh>
      <mesh position={[0.1, 0.46, 0]} castShadow>
        <boxGeometry args={[0.13, 0.92, 0.14]} />
        <meshStandardMaterial color={THEME.colors.guruPants} roughness={0.9} />
      </mesh>
      {/* Sepatu pantofel tua */}
      <mesh position={[-0.1, 0.05, 0.04]}>
        <boxGeometry args={[0.13, 0.1, 0.25]} />
        <meshStandardMaterial color="#121314" roughness={0.6} />
      </mesh>
      <mesh position={[0.1, 0.05, 0.04]}>
        <boxGeometry args={[0.13, 0.1, 0.25]} />
        <meshStandardMaterial color="#121314" roughness={0.6} />
      </mesh>

      {/* Badan kurus — Kemeja Safari Lama */}
      <group position={[0, 1.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.78, 0.2]} />
          <meshStandardMaterial color={THEME.colors.guruSafari} roughness={0.88} />
        </mesh>
        {/* 4 Saku khas kemeja safari */}
        {[-0.1, 0.1].map((sx, i) => (
          <React.Fragment key={i}>
            <mesh position={[sx, 0.16, 0.105]}>
              <boxGeometry args={[0.1, 0.11, 0.015]} />
              <meshStandardMaterial color="#3c4238" roughness={0.9} />
            </mesh>
            <mesh position={[sx, -0.14, 0.105]}>
              <boxGeometry args={[0.11, 0.13, 0.015]} />
              <meshStandardMaterial color="#3c4238" roughness={0.9} />
            </mesh>
          </React.Fragment>
        ))}

        {/* Kepala pucat & tirus */}
        <group position={[0, 0.58, 0]} rotation={[headTiltX, headTurnY, 0]}>
          <mesh position={[0, -0.14, 0]}>
            <cylinderGeometry args={[0.06, 0.07, 0.15, 10]} />
            <meshStandardMaterial color={THEME.colors.guruSkin} roughness={0.82} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[0.23, 0.33, 0.23]} />
            <meshStandardMaterial color={THEME.colors.guruSkin} roughness={0.78} />
          </mesh>
          {/* Rambut klimis tipis tua beruban */}
          <mesh position={[0, 0.14, -0.02]}>
            <boxGeometry args={[0.24, 0.09, 0.24]} />
            <meshStandardMaterial color="#272b2d" roughness={0.85} />
          </mesh>
          {/* Rongga mata cekung gelap */}
          <mesh position={[-0.055, 0.03, 0.116]}>
            <boxGeometry args={[0.055, 0.045, 0.015]} />
            <meshStandardMaterial color="#070a0c" roughness={0.95} />
          </mesh>
          <mesh position={[0.055, 0.03, 0.116]}>
            <boxGeometry args={[0.055, 0.045, 0.015]} />
            <meshStandardMaterial color="#070a0c" roughness={0.95} />
          </mesh>
          {/* Titik mata pucat redup */}
          <mesh position={[-0.055, 0.03, 0.125]}>
            <sphereGeometry args={[0.008, 8, 8]} />
            <meshStandardMaterial
              color="#b9d6da"
              emissive="#7eaeb8"
              emissiveIntensity={1.4}
            />
          </mesh>
          <mesh position={[0.055, 0.03, 0.125]}>
            <sphereGeometry args={[0.008, 8, 8]} />
            <meshStandardMaterial
              color="#b9d6da"
              emissive="#7eaeb8"
              emissiveIntensity={1.4}
            />
          </mesh>
          {/* Mulut terbuka saat membentak */}
          <mesh position={[0, -0.085, 0.117]}>
            <boxGeometry args={[0.08, 0.018 + jawOpen * 0.055, 0.012]} />
            <meshStandardMaterial color="#110b0c" roughness={0.95} />
          </mesh>
        </group>

        {/* Lengan Kiri (kaku di samping) */}
        <group position={[-0.25, 0.28, 0]}>
          <mesh position={[0, -0.3, 0]}>
            <boxGeometry args={[0.1, 0.62, 0.11]} />
            <meshStandardMaterial color={THEME.colors.guruSafari} roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.64, 0]}>
            <boxGeometry args={[0.08, 0.12, 0.08]} />
            <meshStandardMaterial color={THEME.colors.guruSkin} roughness={0.8} />
          </mesh>
        </group>

        {/* Lengan Kanan memegang bendera Merah Putih */}
        <group position={[0.25, 0.28, 0]} rotation={[holdingFlag ? -0.55 : 0, 0, 0]}>
          <mesh position={[0, -0.3, 0]}>
            <boxGeometry args={[0.1, 0.62, 0.11]} />
            <meshStandardMaterial color={THEME.colors.guruSafari} roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.64, 0]}>
            <boxGeometry args={[0.08, 0.12, 0.08]} />
            <meshStandardMaterial color={THEME.colors.guruSkin} roughness={0.8} />
          </mesh>

          {holdingFlag && (
            <group position={[0, -0.64, 0.05]} rotation={[0.55, 0, 0]}>
              {/* Tongkat bendera kayu tua */}
              <mesh position={[0, 0.85, 0]}>
                <cylinderGeometry args={[0.018, 0.022, 2.3, 10]} />
                <meshStandardMaterial color="#3b2d22" roughness={0.85} />
              </mesh>
              {/* Kain Bendera Merah Putih tersegmentasi (kibar deterministik) */}
              <group position={[0.02, 1.68, 0]}>
                {Array.from({length: flagSegments}, (_, i) => {
                  const segW = 0.16;
                  const waveZ = Math.sin(flagWavePhase - i * 0.65) * 0.045 * (i / flagSegments);
                  const waveY = Math.cos(flagWavePhase - i * 0.5) * 0.015 * (i / flagSegments);
                  return (
                    <group key={i} position={[i * segW + segW / 2, waveY, waveZ]}>
                      {/* Merah (atas) */}
                      <mesh position={[0, 0.14, 0]}>
                        <boxGeometry args={[segW + 0.005, 0.28, 0.012]} />
                        <meshStandardMaterial color={THEME.colors.flagRed} roughness={0.85} />
                      </mesh>
                      {/* Putih (bawah) */}
                      <mesh position={[0, -0.14, 0]}>
                        <boxGeometry args={[segW + 0.005, 0.28, 0.012]} />
                        <meshStandardMaterial color={THEME.colors.flagWhite} roughness={0.85} />
                      </mesh>
                    </group>
                  );
                })}
              </group>
            </group>
          )}
        </group>
      </group>
    </group>
  );
};
