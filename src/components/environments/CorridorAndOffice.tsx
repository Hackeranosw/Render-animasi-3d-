import React from 'react';
import {THEME} from '../../config/theme';

interface CorridorProps {
  lampSwing?: number;
}

/**
 * Koridor sekolah tua (untuk Shot 4 & 5).
 */
export const Corridor: React.FC<CorridorProps> = ({lampSwing = 0}) => {
  return (
    <group>
      {/* Lantai ubin tua */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.5, 28]} />
        <meshStandardMaterial color="#182226" roughness={0.82} />
      </mesh>
      {/* Langit-langit */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.6, 0]}>
        <planeGeometry args={[5.5, 28]} />
        <meshStandardMaterial color="#111a1e" roughness={0.95} />
      </mesh>
      {/* Dinding kiri (pintu-pintu kelas) */}
      <mesh position={[-2.4, 1.8, 0]} receiveShadow>
        <boxGeometry args={[0.25, 3.6, 28]} />
        <meshStandardMaterial color="#233238" roughness={0.92} />
      </mesh>
      {[-8, -2, 4, 10].map((dz, i) => (
        <mesh key={i} position={[-2.25, 1.2, dz]}>
          <boxGeometry args={[0.08, 2.4, 1.1]} />
          <meshStandardMaterial color="#2c221b" roughness={0.88} />
        </mesh>
      ))}
      {/* Pilar-pilar kanan (menghadap ke lapangan gelap) */}
      {[-10, -6, -2, 2, 6, 10].map((pz, i) => (
        <mesh key={i} position={[2.2, 1.8, pz]} castShadow>
          <boxGeometry args={[0.32, 3.6, 0.32]} />
          <meshStandardMaterial color="#2a3a40" roughness={0.9} />
        </mesh>
      ))}
      {/* Lampu gantung tua redup berkedip halus */}
      <group position={[0, 3.6, -2]} rotation={[0, 0, lampSwing]}>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.9, 8]} />
          <meshStandardMaterial color="#15181a" />
        </mesh>
        <mesh position={[0, -0.95, 0]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial
            color="#c7d8d6"
            emissive="#8cb8bd"
            emissiveIntensity={1.6}
          />
        </mesh>
        <pointLight position={[0, -1.1, 0]} intensity={1.8} distance={9} color="#7eaab3" />
      </group>

      <ambientLight intensity={0.16} color={THEME.colors.fillCold} />
      <directionalLight position={[8, 6, -4]} intensity={0.6} color={THEME.colors.moonKey} />
    </group>
  );
};

interface TeachersRoomProps {
  doorClosedAngle?: number; // 0 = tertutup rapat, 1.2 = terbuka
  cabinetOpenAngle?: number;
  shadowUnderDoorProgress?: number; // 0 - 1 bayangan kaki di bawah celah pintu (Shot 10)
}

/**
 * Ruang Guru (untuk Shot 8, 9, 10): pintu terkunci, celah bawah pintu, lemari arsip, meja.
 */
export const TeachersRoom: React.FC<TeachersRoomProps> = ({
  doorClosedAngle = 0,
  cabinetOpenAngle = 0,
  shadowUnderDoorProgress = 0,
}) => {
  return (
    <group>
      {/* Lantai kayu/ubin gelap */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#151d21" roughness={0.86} />
      </mesh>
      {/* Dinding belakang (berisi pintu ruang guru) */}
      <mesh position={[-2.2, 1.8, -3.5]}>
        <boxGeometry args={[3.6, 3.6, 0.25]} />
        <meshStandardMaterial color="#1f2d33" roughness={0.92} />
      </mesh>
      <mesh position={[2.2, 1.8, -3.5]}>
        <boxGeometry args={[3.6, 3.6, 0.25]} />
        <meshStandardMaterial color="#1f2d33" roughness={0.92} />
      </mesh>
      <mesh position={[0, 3.1, -3.5]}>
        <boxGeometry args={[1.4, 1.0, 0.25]} />
        <meshStandardMaterial color="#1f2d33" roughness={0.92} />
      </mesh>
      {/* Dinding kiri & kanan */}
      <mesh position={[-4, 1.8, 0]}>
        <boxGeometry args={[0.25, 3.6, 8]} />
        <meshStandardMaterial color="#1b272c" roughness={0.92} />
      </mesh>
      <mesh position={[4, 1.8, 0]}>
        <boxGeometry args={[0.25, 3.6, 8]} />
        <meshStandardMaterial color="#1b272c" roughness={0.92} />
      </mesh>

      {/* Pintu Ruang Guru (ada celah 6cm di bawah pintu untuk cahaya & bayangan Shot 10) */}
      <group position={[-0.6, 0, -3.45]} rotation={[0, doorClosedAngle, 0]}>
        <mesh position={[0.6, 1.32, 0]} castShadow>
          <boxGeometry args={[1.2, 2.52, 0.08]} />
          <meshStandardMaterial color="#30231a" roughness={0.85} />
        </mesh>
        {/* Gagang pintu + kunci */}
        <mesh position={[1.05, 1.12, 0.07]}>
          <boxGeometry args={[0.14, 0.05, 0.08]} />
          <meshStandardMaterial color="#8f8672" metalness={0.8} roughness={0.35} />
        </mesh>
      </group>

      {/* Cahaya biru pucat koridor masuk lewat celah bawah pintu */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -3.05]}>
        <planeGeometry args={[1.25, 0.9]} />
        <meshBasicMaterial
          color="#5ea2b3"
          transparent
          opacity={0.38}
        />
      </mesh>

      {/* Bayangan dua kaki menghalangi celah cahaya bawah pintu (Shot 10) */}
      {shadowUnderDoorProgress > 0.01 && (
        <group position={[0, 0.02, -3.22]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.22, 0, 0]}>
            <planeGeometry args={[0.24 * shadowUnderDoorProgress, 0.72]} />
            <meshBasicMaterial color="#020507" transparent opacity={0.92 * shadowUnderDoorProgress} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.22, 0, 0]}>
            <planeGeometry args={[0.24 * shadowUnderDoorProgress, 0.72]} />
            <meshBasicMaterial color="#020507" transparent opacity={0.92 * shadowUnderDoorProgress} />
          </mesh>
        </group>
      )}

      {/* Lemari arsip kayu tua di sisi kanan */}
      <group position={[2.6, 0, -1.2]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[1.3, 2.3, 0.55]} />
          <meshStandardMaterial color="#2a2018" roughness={0.9} />
        </mesh>
        {/* Pintu lemari terbuka */}
        <group position={[-0.62, 1.15, 0.28]} rotation={[0, -cabinetOpenAngle, 0]}>
          <mesh position={[0.31, 0, 0]}>
            <boxGeometry args={[0.62, 2.15, 0.05]} />
            <meshStandardMaterial color="#36281e" roughness={0.88} />
          </mesh>
        </group>
      </group>

      {/* Meja guru */}
      <group position={[0.4, 0, 0.8]}>
        <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.08, 0.9]} />
          <meshStandardMaterial color="#2e241c" roughness={0.85} />
        </mesh>
        {[-0.7, 0.7].map((lx, i) =>
          [-0.36, 0.36].map((lz, j) => (
            <mesh key={`${i}-${j}`} position={[lx, 0.4, lz]}>
              <boxGeometry args={[0.08, 0.8, 0.08]} />
              <meshStandardMaterial color="#241c16" roughness={0.9} />
            </mesh>
          )),
        )}
      </group>

      <ambientLight intensity={0.18} color={THEME.colors.fillCold} />
      <pointLight position={[0, 2.6, 0.5]} intensity={1.1} distance={9} color="#588e9c" />
    </group>
  );
};
