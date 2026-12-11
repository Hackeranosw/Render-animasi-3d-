import React from 'react';

interface WargaProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  shirtColor?: string;
  sarongColor?: string;
  walkPhase?: number;
  walkAmp?: number;
}

/**
 * Siluet warga desa Jawa Barat (untuk Shot 3 malam & Shot 11 pagi).
 */
export const Warga: React.FC<WargaProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  shirtColor = '#2b3438',
  sarongColor = '#1c2326',
  walkPhase = 0,
  walkAmp = 0,
}) => {
  const step = Math.sin(walkPhase) * walkAmp;
  const bob = Math.abs(Math.sin(walkPhase)) * walkAmp * 0.05;

  return (
    <group position={[position[0], position[1] + bob, position[2]]} rotation={rotation}>
      <mesh position={[0, 0.45, 0]} rotation={[step * 0.15, 0, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.9, 10]} />
        <meshStandardMaterial color={sarongColor} roughness={0.92} />
      </mesh>
      <mesh position={[0, 1.18, 0]} castShadow>
        <boxGeometry args={[0.42, 0.62, 0.22]} />
        <meshStandardMaterial color={shirtColor} roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.65, 0]} castShadow>
        <sphereGeometry args={[0.145, 12, 12]} />
        <meshStandardMaterial color="#9c7e68" roughness={0.82} />
      </mesh>
      {/* Peci / rambut gelap */}
      <mesh position={[0, 1.76, 0]}>
        <cylinderGeometry args={[0.135, 0.14, 0.09, 12]} />
        <meshStandardMaterial color="#111316" roughness={0.9} />
      </mesh>
    </group>
  );
};
