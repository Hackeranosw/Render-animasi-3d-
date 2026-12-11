import React, {useMemo} from 'react';
import {random} from 'remotion';
import {THEME} from '../../config/theme';

interface SchoolFieldProps {
  isMorning?: boolean;
  gateOpenAngle?: number;
  showBell?: boolean;
  bellSwing?: number;
}

/**
 * Lingkungan utama: Lapangan upacara & bangunan sekolah tua Indonesia (kosong 20 tahun).
 */
export const SchoolField: React.FC<SchoolFieldProps> = ({
  isMorning = false,
  gateOpenAngle = 0.25,
  showBell = true,
  bellSwing = 0,
}) => {
  const trees = useMemo(() => {
    const items: Array<{x: number; z: number; h: number; r: number}> = [];
    for (let i = 0; i < 24; i++) {
      const side = i < 12 ? -1 : 1;
      const x = side * (11 + random(`tx-${i}`) * 14);
      const z = -18 + random(`tz-${i}`) * 34;
      const h = 4.5 + random(`th-${i}`) * 4.5;
      const r = 1.4 + random(`tr-${i}`) * 1.4;
      items.push({x, z, h, r});
    }
    return items;
  }, []);

  const wallColor = isMorning ? '#8e9694' : '#26343a';
  const roofColor = isMorning ? '#5c3b30' : '#241a18';
  const groundColor = isMorning ? '#495250' : '#121c21';

  return (
    <group>
      {/* Tanah / Lapangan beton retak */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={groundColor} roughness={0.95} />
      </mesh>

      {/* Garis lapangan upacara pudar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2]}>
        <ringGeometry args={[5.8, 5.95, 4]} />
        <meshStandardMaterial color={isMorning ? '#6a7573' : '#1e2f36'} roughness={0.95} />
      </mesh>

      {/* Podium kecil & Tiang Bendera (tanpa bendera) di utara lapangan (z = -6.5) */}
      <group position={[0, 0, -6.5]}>
        <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
          <boxGeometry args={[1.6, 0.4, 1.6]} />
          <meshStandardMaterial color={isMorning ? '#757d7b' : '#212d33'} roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.0, 0.14, 1.0]} />
          <meshStandardMaterial color={isMorning ? '#858e8c' : '#29373d'} roughness={0.9} />
        </mesh>
        {/* Tiang besi putih kusam tinggi */}
        <mesh position={[0, 4.9, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.075, 9.0, 12]} />
          <meshStandardMaterial color="#8d999c" metalness={0.55} roughness={0.55} />
        </mesh>
        {/* Bola puncak tiang */}
        <mesh position={[0, 9.45, 0]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color="#9fa38b" metalness={0.7} roughness={0.35} />
        </mesh>
      </group>

      {/* Gedung Sekolah Tua Utama (Belakang lapangan, z = -13) */}
      <group position={[0, 0, -13]}>
        {/* Dinding utama */}
        <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[20, 4.4, 4.2]} />
          <meshStandardMaterial color={wallColor} roughness={0.92} />
        </mesh>
        {/* Atap limas/genteng tua */}
        <mesh position={[0, 5.3, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[14.8, 2.4, 4]} />
          <meshStandardMaterial color={roofColor} roughness={0.94} />
        </mesh>
        {/* Teras & Tiang koridor depan */}
        <mesh position={[0, 0.2, 2.8]} receiveShadow>
          <boxGeometry args={[20.2, 0.4, 1.8]} />
          <meshStandardMaterial color={isMorning ? '#68716f' : '#1b262b'} roughness={0.92} />
        </mesh>
        {[-8.5, -5.1, -1.7, 1.7, 5.1, 8.5].map((px, i) => (
          <mesh key={i} position={[px, 2.1, 3.5]} castShadow>
            <boxGeometry args={[0.28, 3.8, 0.28]} />
            <meshStandardMaterial color={isMorning ? '#98a19e' : '#304047'} roughness={0.9} />
          </mesh>
        ))}
        {/* Jendela gelap kelas */}
        {[-7, -3.5, 0, 3.5, 7].map((wx, i) => (
          <mesh key={i} position={[wx, 2.3, 2.12]}>
            <boxGeometry args={[1.6, 1.4, 0.08]} />
            <meshStandardMaterial color="#05090c" roughness={0.4} metalness={0.3} />
          </mesh>
        ))}
        {/* Lonceng besi gantung di teras */}
        {showBell && (
          <group position={[5.1, 3.2, 3.65]} rotation={[0, 0, bellSwing]}>
            <mesh position={[0, -0.25, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
              <meshStandardMaterial color="#3c4245" metalness={0.7} roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.58, 0]}>
              <cylinderGeometry args={[0.12, 0.16, 0.34, 12]} />
              <meshStandardMaterial color="#4f483f" metalness={0.8} roughness={0.4} />
            </mesh>
          </group>
        )}
      </group>

      {/* Sayap Gedung Kiri (Koridor samping) */}
      <group position={[-11.5, 0, -2]}>
        <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 4.2, 16]} />
          <meshStandardMaterial color={wallColor} roughness={0.92} />
        </mesh>
        <mesh position={[0, 4.7, 0]}>
          <boxGeometry args={[4.4, 1.1, 16.4]} />
          <meshStandardMaterial color={roofColor} roughness={0.94} />
        </mesh>
      </group>

      {/* Gerbang Besi Sekolah Tua (z = 11.5) */}
      <group position={[0, 0, 11.5]}>
        {/* Pilar bata kiri & kanan */}
        <mesh position={[-2.6, 1.4, 0]} castShadow>
          <boxGeometry args={[0.65, 2.8, 0.65]} />
          <meshStandardMaterial color={isMorning ? '#7a8280' : '#232f35'} roughness={0.95} />
        </mesh>
        <mesh position={[2.6, 1.4, 0]} castShadow>
          <boxGeometry args={[0.65, 2.8, 0.65]} />
          <meshStandardMaterial color={isMorning ? '#7a8280' : '#232f35'} roughness={0.95} />
        </mesh>
        {/* Pagar tembok samping */}
        <mesh position={[-10, 1.0, 0]}>
          <boxGeometry args={[14.2, 2.0, 0.35]} />
          <meshStandardMaterial color={isMorning ? '#747c7a' : '#1d272c'} roughness={0.95} />
        </mesh>
        <mesh position={[10, 1.0, 0]}>
          <boxGeometry args={[14.2, 2.0, 0.35]} />
          <meshStandardMaterial color={isMorning ? '#747c7a' : '#1d272c'} roughness={0.95} />
        </mesh>
        {/* Daun gerbang besi kiri */}
        <group position={[-2.25, 0, 0]} rotation={[0, gateOpenAngle, 0]}>
          <mesh position={[1.1, 1.15, 0]}>
            <boxGeometry args={[2.15, 2.1, 0.08]} />
            <meshStandardMaterial
              color="#1b2226"
              metalness={0.65}
              roughness={0.6}
              wireframe
            />
          </mesh>
        </group>
        {/* Daun gerbang besi kanan */}
        <group position={[2.25, 0, 0]} rotation={[0, -gateOpenAngle * 0.6, 0]}>
          <mesh position={[-1.1, 1.15, 0]}>
            <boxGeometry args={[2.15, 2.1, 0.08]} />
            <meshStandardMaterial
              color="#1b2226"
              metalness={0.65}
              roughness={0.6}
              wireframe
            />
          </mesh>
        </group>
      </group>

      {/* Pepohonan gelap mengelilingi sekolah */}
      {trees.map((t, i) => (
        <group key={i} position={[t.x, 0, t.z]}>
          <mesh position={[0, t.h * 0.35, 0]}>
            <cylinderGeometry args={[0.16, 0.25, t.h * 0.7, 7]} />
            <meshStandardMaterial color="#171614" roughness={0.95} />
          </mesh>
          <mesh position={[0, t.h * 0.78, 0]}>
            <dodecahedronGeometry args={[t.r, 0]} />
            <meshStandardMaterial
              color={isMorning ? '#2c3d35' : '#0b181c'}
              roughness={0.95}
            />
          </mesh>
        </group>
      ))}

      {/* Pencahayaan 3 titik dasar */}
      {isMorning ? (
        <>
          <ambientLight intensity={0.75} color="#c5d6d9" />
          <directionalLight position={[12, 18, 10]} intensity={1.8} color="#e8ece6" castShadow />
          <directionalLight position={[-10, 6, -8]} intensity={0.6} color="#8baeb8" />
        </>
      ) : (
        <>
          <ambientLight intensity={0.22} color={THEME.colors.fillCold} />
          {/* Key: Cahaya bulan biru kehijauan dingin */}
          <directionalLight
            position={[8, 16, 10]}
            intensity={0.95}
            color={THEME.colors.moonKey}
            castShadow
          />
          {/* Rim: Pemisah siluet dari kabut */}
          <directionalLight position={[-10, 8, -14]} intensity={0.85} color={THEME.colors.rimTeal} />
          {/* Fill lembut */}
          <hemisphereLight args={['#1a3c4a', '#060c10', 0.35]} />
        </>
      )}
    </group>
  );
};
