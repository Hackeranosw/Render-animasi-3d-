import React, {useMemo} from 'react';
import {random} from 'remotion';
import * as THREE from 'three';
import {THEME} from '../../config/theme';

interface AtmosphereProps {
  frame: number;
  fogDensity?: number;
  fogColor?: string;
  mistCount?: number;
  particleCount?: number;
  spread?: number;
  mistOpacity?: number;
}

/**
 * Menciptakan kabut volumetrik berlapis + partikel debu ambient secara deterministik.
 */
export const Atmosphere: React.FC<AtmosphereProps> = ({
  frame,
  fogDensity = 0.042,
  fogColor = THEME.colors.fogNight,
  mistCount = 14,
  particleCount = 90,
  spread = 28,
  mistOpacity = 0.16,
}) => {
  // Tekstur kabut radial lembut dibuat sekali secara prosedural
  const mistTexture = useMemo(() => {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(130, 175, 185, 0.75)');
      grad.addColorStop(0.5, 'rgba(70, 115, 128, 0.3)');
      grad.addColorStop(1, 'rgba(10, 24, 32, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const mistLayers = useMemo(() => {
    return Array.from({length: mistCount}, (_, i) => ({
      x: (random(`mist-x-${i}`) - 0.5) * spread,
      y: 0.6 + random(`mist-y-${i}`) * 2.2,
      z: (random(`mist-z-${i}`) - 0.5) * spread,
      scale: 6 + random(`mist-s-${i}`) * 9,
      speed: 0.008 + random(`mist-v-${i}`) * 0.014,
      phase: random(`mist-p-${i}`) * Math.PI * 2,
    }));
  }, [mistCount, spread]);

  const particles = useMemo(() => {
    return Array.from({length: particleCount}, (_, i) => ({
      x: (random(`pt-x-${i}`) - 0.5) * spread * 0.9,
      y: 0.3 + random(`pt-y-${i}`) * 5.5,
      z: (random(`pt-z-${i}`) - 0.5) * spread * 0.9,
      size: 0.025 + random(`pt-s-${i}`) * 0.035,
      speedY: 0.002 + random(`pt-vy-${i}`) * 0.004,
      driftPhase: random(`pt-p-${i}`) * Math.PI * 2,
    }));
  }, [particleCount, spread]);

  return (
    <>
      <fogExp2 attach="fog" args={[fogColor, fogDensity]} />
      <group>
        {mistLayers.map((m, idx) => {
          const offsetX = Math.sin(frame * m.speed + m.phase) * 2.4;
          const offsetZ = Math.cos(frame * m.speed * 0.7 + m.phase) * 1.4;
          return (
            <mesh
              key={`mist-${idx}`}
              position={[m.x + offsetX, m.y, m.z + offsetZ]}
              rotation={[-0.12, Math.sin(m.phase) * 0.3, 0]}
            >
              <planeGeometry args={[m.scale, m.scale * 0.45]} />
              <meshBasicMaterial
                map={mistTexture}
                transparent
                opacity={mistOpacity}
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        })}

        {particles.map((p, idx) => {
          const y = ((p.y + frame * p.speedY) % 5.8) + 0.2;
          const x = p.x + Math.sin(frame * 0.02 + p.driftPhase) * 0.35;
          return (
            <mesh key={`pt-${idx}`} position={[x, y, p.z]}>
              <sphereGeometry args={[p.size, 6, 6]} />
              <meshBasicMaterial color="#9fc5cc" transparent opacity={0.38} depthWrite={false} />
            </mesh>
          );
        })}
      </group>
    </>
  );
};
