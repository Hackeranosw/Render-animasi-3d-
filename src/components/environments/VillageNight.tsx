import React, {useMemo} from 'react';
import {random} from 'remotion';
import {THEME} from '../../config/theme';

interface VillageNightProps {
  clockProgress: number; // 0 = 23:59:50 -> 1 = 00:00:00
}

/**
 * Lingkungan Shot 2: Desa terpencil Jawa Barat malam Jumat + jam dinding tua menunjuk 00:00.
 */
export const VillageNight: React.FC<VillageNightProps> = ({clockProgress}) => {
  const houses = useMemo(() => {
    return Array.from({length: 10}, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      return {
        x: side * (4.8 + random(`hx-${i}`) * 2.4),
        z: 4 - row * 5.2,
        w: 3.2 + random(`hw-${i}`) * 1.4,
        h: 2.2 + random(`hh-${i}`) * 0.7,
        d: 3.4 + random(`hd-${i}`) * 1.2,
        lit: i === 2,
      };
    });
  }, []);

  // Jarum menit & detik bergerak menuju tepat 00:00 (0 radian = mengarah ke atas)
  const minuteAngle = (1 - clockProgress) * 0.14;
  const secondAngle = (1 - clockProgress) * Math.PI * 0.45;

  return (
    <group>
      {/* Tanah & jalan kampung */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#0b1418" roughness={0.96} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -4]}>
        <planeGeometry args={[3.4, 42]} />
        <meshStandardMaterial color="#162126" roughness={0.95} />
      </mesh>

      {/* Bulan pucat di langit jauh */}
      <mesh position={[-6, 12, -32]}>
        <sphereGeometry args={[1.4, 20, 20]} />
        <meshStandardMaterial
          color="#cde3e6"
          emissive="#86b7c2"
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Rumah-rumah warga gelap */}
      {houses.map((h, i) => (
        <group key={i} position={[h.x, 0, h.z]}>
          <mesh position={[0, h.h / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[h.w, h.h, h.d]} />
            <meshStandardMaterial color="#192328" roughness={0.92} />
          </mesh>
          <mesh position={[0, h.h + 0.75, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[h.w * 0.85, 1.5, 4]} />
            <meshStandardMaterial color="#1a1414" roughness={0.95} />
          </mesh>
          <mesh position={[h.x < 0 ? h.w / 2 + 0.02 : -h.w / 2 - 0.02, h.h * 0.55, 0]}>
            <boxGeometry args={[0.05, 0.7, 0.7]} />
            <meshStandardMaterial
              color={h.lit ? '#5e5034' : '#05080a'}
              emissive={h.lit ? '#524022' : '#000000'}
              emissiveIntensity={h.lit ? 0.5 : 0}
            />
          </mesh>
        </group>
      ))}

      {/* Jam dinding tua 3D menghadap kamera (+Z) menunjuk tepat 00:00 */}
      <group position={[-1.4, 1.85, 3.2]} rotation={[Math.PI / 2, 0, -0.22]}>
        <mesh>
          <cylinderGeometry args={[0.56, 0.56, 0.1, 28]} />
          <meshStandardMaterial color="#1c1714" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.48, 28]} />
          <meshStandardMaterial color="#b9c6c7" roughness={0.85} />
        </mesh>
        {Array.from({length: 12}, (_, i) => {
          const ang = (i / 12) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.sin(ang) * 0.39, 0.062, -Math.cos(ang) * 0.39]}
              rotation={[0, -ang, 0]}
            >
              <boxGeometry args={[i % 3 === 0 ? 0.035 : 0.018, 0.01, i % 3 === 0 ? 0.09 : 0.05]} />
              <meshStandardMaterial color="#0b1012" />
            </mesh>
          );
        })}
        {/* Jarum Jam tepat di 12 */}
        <group position={[0, 0.07, 0]}>
          <mesh position={[0, 0, -0.12]}>
            <boxGeometry args={[0.032, 0.01, 0.24]} />
            <meshStandardMaterial color="#0b1012" />
          </mesh>
        </group>
        {/* Jarum Menit bergerak menyentuh 12 */}
        <group position={[0, 0.075, 0]} rotation={[0, minuteAngle, 0]}>
          <mesh position={[0, 0, -0.18]}>
            <boxGeometry args={[0.022, 0.01, 0.36]} />
            <meshStandardMaterial color="#0b1012" />
          </mesh>
        </group>
        {/* Jarum Detik merah tua */}
        <group position={[0, 0.08, 0]} rotation={[0, secondAngle, 0]}>
          <mesh position={[0, 0, -0.19]}>
            <boxGeometry args={[0.01, 0.01, 0.4]} />
            <meshStandardMaterial color={THEME.colors.dangerRed} />
          </mesh>
        </group>
      </group>

      <ambientLight intensity={0.2} color={THEME.colors.fillCold} />
      <directionalLight position={[-6, 12, -10]} intensity={1.1} color={THEME.colors.moonKey} />
      <pointLight position={[-0.8, 2.2, 4.4]} intensity={1.6} distance={5} color="#7aa8b3" />
    </group>
  );
};
