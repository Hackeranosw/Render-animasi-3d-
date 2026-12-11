import React, {useMemo} from 'react';
import {random} from 'remotion';
import {THEME} from '../../config/theme';
import {Raka} from './Raka';

export interface SiswaHantuProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scaleY?: number;
  swayPhase?: number;
  headTurnY?: number;
}

/**
 * Karakter tetap: Siswa Hantu
 * Seragam SMA putih abu-abu, wajah pucat kabur tanpa fitur tajam, berdiri kaku rapi.
 */
export const SiswaHantu: React.FC<SiswaHantuProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scaleY = 1,
  swayPhase = 0,
  headTurnY = 0,
}) => {
  const swayZ = Math.sin(swayPhase) * 0.012;

  return (
    <group
      position={position}
      rotation={[rotation[0], rotation[1], rotation[2] + swayZ]}
      scale={[1, scaleY, 1]}
    >
      {/* Celana / Rok abu-abu */}
      <mesh position={[-0.1, 0.42, 0]} castShadow>
        <boxGeometry args={[0.14, 0.84, 0.15]} />
        <meshStandardMaterial color={THEME.colors.siswaPants} roughness={0.88} />
      </mesh>
      <mesh position={[0.1, 0.42, 0]} castShadow>
        <boxGeometry args={[0.14, 0.84, 0.15]} />
        <meshStandardMaterial color={THEME.colors.siswaPants} roughness={0.88} />
      </mesh>
      {/* Sepatu hitam */}
      <mesh position={[-0.1, 0.05, 0.03]}>
        <boxGeometry args={[0.14, 0.1, 0.23]} />
        <meshStandardMaterial color="#101214" roughness={0.7} />
      </mesh>
      <mesh position={[0.1, 0.05, 0.03]}>
        <boxGeometry args={[0.14, 0.1, 0.23]} />
        <meshStandardMaterial color="#101214" roughness={0.7} />
      </mesh>

      {/* Kemeja putih abu-abu */}
      <mesh position={[0, 1.16, 0]} castShadow>
        <boxGeometry args={[0.42, 0.64, 0.21]} />
        <meshStandardMaterial color={THEME.colors.siswaShirt} roughness={0.85} />
      </mesh>
      {/* Dasi abu-abu */}
      <mesh position={[0, 1.24, 0.112]}>
        <boxGeometry args={[0.055, 0.34, 0.01]} />
        <meshStandardMaterial color={THEME.colors.siswaPants} roughness={0.85} />
      </mesh>

      {/* Lengan kaku di samping */}
      <mesh position={[-0.27, 1.14, 0]}>
        <boxGeometry args={[0.11, 0.56, 0.12]} />
        <meshStandardMaterial color={THEME.colors.siswaShirt} roughness={0.85} />
      </mesh>
      <mesh position={[0.27, 1.14, 0]}>
        <boxGeometry args={[0.11, 0.56, 0.12]} />
        <meshStandardMaterial color={THEME.colors.siswaShirt} roughness={0.85} />
      </mesh>

      {/* Kepala pucat kabur (tanpa fitur wajah jelas untuk kesan mistis) */}
      <group position={[0, 1.66, 0]} rotation={[0, headTurnY, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.145, 14, 14]} />
          <meshStandardMaterial color={THEME.colors.siswaSkin} roughness={0.92} />
        </mesh>
        {/* Rambut gelap */}
        <mesh position={[0, 0.05, -0.02]}>
          <sphereGeometry args={[0.152, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color="#111518" roughness={0.95} />
        </mesh>
      </group>
    </group>
  );
};

interface BarisanSiswaProps {
  frame: number;
  rows?: number;
  cols?: number;
  position?: [number, number, number];
  includeRakaAtBack?: boolean;
  rakaHeadTurnY?: number;
}

/**
 * Formasi puluhan siswa hantu berdiri kaku rapi di lapangan.
 * Pada Shot 12, siswa paling belakang tengah diganti Raka berseragam satpam biru tua.
 */
export const BarisanSiswa: React.FC<BarisanSiswaProps> = ({
  frame,
  rows = 4,
  cols = 7,
  position = [0, 0, 0],
  includeRakaAtBack = false,
  rakaHeadTurnY = 0,
}) => {
  const grid = useMemo(() => {
    const items: Array<{row: number; col: number; x: number; z: number; scaleY: number; phase: number}> = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x = (c - (cols - 1) / 2) * 1.15 + (random(`sx-${idx}`) - 0.5) * 0.08;
        const z = r * 1.35 + (random(`sz-${idx}`) - 0.5) * 0.06;
        const scaleY = 0.94 + random(`sy-${idx}`) * 0.12;
        const phase = random(`sp-${idx}`) * Math.PI * 2;
        items.push({row: r, col: c, x, z, scaleY, phase});
      }
    }
    return items;
  }, [rows, cols]);

  const backCenterCol = Math.floor(cols / 2);

  return (
    <group position={position}>
      {grid.map((item) => {
        const isRakaSlot =
          includeRakaAtBack && item.row === rows - 1 && item.col === backCenterCol;

        if (isRakaSlot) {
          return (
            <Raka
              key="raka-ghost-slot"
              position={[item.x, 0, item.z]}
              rotation={[0, Math.PI, 0]} // Menghadap ke depan (ke arah guru / -Z)
              hasFlashlight={false}
              isGhost
              headTurnY={rakaHeadTurnY}
              breathing={frame * 0.04}
              breathingAmp={0.008}
            />
          );
        }

        return (
          <SiswaHantu
            key={`${item.row}-${item.col}`}
            position={[item.x, 0, item.z]}
            rotation={[0, Math.PI, 0]}
            scaleY={item.scaleY}
            swayPhase={frame * 0.025 + item.phase}
          />
        );
      })}
    </group>
  );
};
