import React, {useMemo} from 'react';
import * as THREE from 'three';

interface AlbumFotoProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  pageFlipProgress: number; // 0 -> 1 membalik halaman demi halaman
}

/**
 * Album foto tua 3D untuk Shot 9:
 * Menampilkan foto upacara bendera 20 tahun lalu dengan satu wajah di barisan belakang yang mirip Raka.
 */
export const AlbumFoto: React.FC<AlbumFotoProps> = ({
  position = [0.4, 0.86, 0.8],
  rotation = [0, 0, 0],
  pageFlipProgress,
}) => {
  // Tekstur foto upacara 20 tahun lalu dibuat prosedural secara deterministik
  const photoTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Kertas album tua kekuningan/sepia
      ctx.fillStyle = '#c8bca2';
      ctx.fillRect(0, 0, 512, 512);

      // Bingkai foto vintage
      ctx.fillStyle = '#1b1a18';
      ctx.fillRect(36, 46, 440, 350);

      // Langit foto sepia pudar
      const sky = ctx.createLinearGradient(0, 54, 0, 250);
      sky.addColorStop(0, '#5a5548');
      sky.addColorStop(1, '#9c927d');
      ctx.fillStyle = sky;
      ctx.fillRect(46, 56, 420, 330);

      // Siluet sekolah & tiang bendera
      ctx.fillStyle = '#3d3930';
      ctx.fillRect(60, 140, 390, 95);
      ctx.fillStyle = '#2b2822';
      ctx.fillRect(252, 72, 6, 170);

      // Barisan siswa sepia
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 7; c++) {
          const x = 96 + c * 52;
          const y = 242 + r * 42;
          const isRakaFace = r === 2 && c === 3;

          // Badan seragam
          ctx.fillStyle = isRakaFace ? '#1d2b3a' : '#b8b09c';
          ctx.fillRect(x - 14, y + 12, 28, 34);

          // Wajah
          ctx.fillStyle = isRakaFace ? '#d8c5a8' : '#a89f8d';
          ctx.beginPath();
          ctx.arc(x, y, isRakaFace ? 14 : 11, 0, Math.PI * 2);
          ctx.fill();

          // Rambut
          ctx.fillStyle = '#191714';
          ctx.beginPath();
          ctx.arc(x, y - 4, isRakaFace ? 14 : 11, Math.PI, Math.PI * 2);
          ctx.fill();

          // Fitur wajah Raka jauh lebih tajam & menatap kamera
          if (isRakaFace) {
            ctx.fillStyle = '#11100e';
            ctx.fillRect(x - 6, y - 1, 4, 3);
            ctx.fillRect(x + 2, y - 1, 4, 3);
            ctx.fillRect(x - 4, y + 6, 8, 2);
            // Lingkaran sorotan samar
            ctx.strokeStyle = 'rgba(130, 30, 30, 0.55)';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(x, y + 2, 24, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      // Tulisan tangan pudar di bawah foto
      ctx.fillStyle = '#2b251c';
      ctx.font = 'italic 22px Georgia, serif';
      ctx.fillText('Upacara Bendera — 20 Tahun Lalu', 86, 442);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Halaman yang membalik (0 -> -Math.PI)
  const flipAngle = -Math.min(1, Math.max(0, pageFlipProgress)) * Math.PI * 0.96;

  return (
    <group position={position} rotation={rotation}>
      {/* Sampul kulit album tua */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[0.92, 0.03, 0.64]} />
        <meshStandardMaterial color="#382218" roughness={0.92} />
      </mesh>
      {/* Halaman kiri */}
      <mesh position={[-0.22, 0.022, 0]}>
        <boxGeometry args={[0.42, 0.015, 0.58]} />
        <meshStandardMaterial color="#b3a58c" roughness={0.95} />
      </mesh>
      {/* Halaman kanan dengan foto upacara 20 tahun lalu */}
      <mesh position={[0.22, 0.022, 0]}>
        <boxGeometry args={[0.42, 0.015, 0.58]} />
        <meshStandardMaterial map={photoTexture} roughness={0.85} />
      </mesh>
      {/* Lembar halaman yang sedang dibalik */}
      <group position={[0, 0.034, 0]} rotation={[0, 0, flipAngle]}>
        <mesh position={[0.21, 0, 0]}>
          <boxGeometry args={[0.41, 0.006, 0.56]} />
          <meshStandardMaterial color="#c2b499" roughness={0.94} />
        </mesh>
      </group>
    </group>
  );
};
