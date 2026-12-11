import React, {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

export interface CameraRigProps {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  frame: number;
  handheldAmp?: number; // Default 0.015 untuk kesan organik halus
  roll?: number;
}

/**
 * Mengatur posisi dan arah kamera secara 100% deterministik dari frame.
 * Tidak menggunakan useFrame agar setiap frame render konsisten.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  position,
  lookAt,
  fov = 40,
  frame,
  handheldAmp = 0.015,
  roll = 0,
}) => {
  const camera = useThree((state) => state.camera);

  // Handheld noise deterministik menggunakan kombinasi sinus tak-harmonik
  const driftX = (Math.sin(frame * 0.071) * 0.6 + Math.cos(frame * 0.137) * 0.4) * handheldAmp;
  const driftY = (Math.cos(frame * 0.059) * 0.65 + Math.sin(frame * 0.113) * 0.35) * handheldAmp;
  const driftZ = Math.sin(frame * 0.043) * handheldAmp * 0.5;

  useLayoutEffect(() => {
    camera.position.set(position[0] + driftX, position[1] + driftY, position[2] + driftZ);
    camera.lookAt(new THREE.Vector3(lookAt[0], lookAt[1], lookAt[2]));
    if (roll !== 0) {
      camera.rotation.z += roll;
    }
    if (camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(camera.fov - fov) > 0.01) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    }
  }, [camera, position, lookAt, fov, driftX, driftY, driftZ, roll]);

  return null;
};
