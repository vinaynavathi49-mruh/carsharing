import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function CinematicCamera({
  activeAct = 1,
  actProgress = 0,
  carPosition = [0, 0, 0],
  isAccelerating = false,
  isDrifting = false,
  mousePos = { x: 0, y: 0 }
}) {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(3.8, 1.8, 4.5));
  const currentLookAt = useRef(new THREE.Vector3(0, 0.5, 0));

  useFrame((state, delta) => {
    // Determine target camera coordinates based on cinematic Act
    const targetPos = new THREE.Vector3();
    const targetLookAt = new THREE.Vector3(carPosition[0], carPosition[1] + 0.4, carPosition[2]);

    if (activeAct === 1) {
      // Act 1: Front low-angle hero arrival shot
      targetPos.set(
        carPosition[0] + 3.2 + mousePos.x * 0.8,
        1.4 - mousePos.y * 0.4,
        carPosition[2] + 4.8
      );
    } else if (activeAct === 2) {
      // Act 2: Dynamic 3/4 cornering tracking shot
      targetPos.set(
        carPosition[0] + 4.5,
        1.8,
        carPosition[2] + 3.2
      );
    } else if (activeAct === 3) {
      // Act 3: Side-rear follow drift angle with low stance
      targetPos.set(
        carPosition[0] - 3.8,
        1.2,
        carPosition[2] - 3.5
      );
    } else if (activeAct === 4) {
      // Act 4: Pull back wide velocity chase shot
      targetPos.set(
        carPosition[0] + mousePos.x * 0.5,
        1.6,
        carPosition[2] - 6.5
      );
    } else {
      // Act 5: Showcase elevated angle
      targetPos.set(
        carPosition[0] + 4.2 + mousePos.x * 0.6,
        2.2,
        carPosition[2] + 4.0
      );
    }

    // Add subtle speed camera shake during drifting or hard acceleration
    if (isDrifting || isAccelerating) {
      const shakeIntensity = isDrifting ? 0.04 : 0.02;
      targetPos.x += (Math.random() - 0.5) * shakeIntensity;
      targetPos.y += (Math.random() - 0.5) * shakeIntensity;
    }

    // Smooth lerp camera position
    currentPos.current.lerp(targetPos, delta * 3.5);
    camera.position.copy(currentPos.current);

    // Smooth lerp camera lookAt
    currentLookAt.current.lerp(targetLookAt, delta * 4.5);
    camera.lookAt(currentLookAt.current);

    // Dynamic FOV adjustment: 50 -> 60 during acceleration
    const targetFov = isAccelerating || activeAct === 4 ? 60 : 48;
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, delta * 3.0);
    camera.updateProjectionMatrix();
  });

  return null;
}
