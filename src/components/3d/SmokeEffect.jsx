import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function SmokeEffect({
  isDrifting = false,
  driftIntensity = 0,
  carPosition = [0, 0, 0],
  carRotationY = 0
}) {
  const particleCount = 45;
  const meshRef = useRef();

  // Create initial particle pool data
  const { positions, velocities, scales, opacities, lifeTimes } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const vel = new Float32Array(particleCount * 3);
    const sca = new Float32Array(particleCount);
    const opac = new Float32Array(particleCount);
    const life = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = 0;
      pos[i * 3 + 1] = -100; // start hidden underground
      pos[i * 3 + 2] = 0;

      vel[i * 3] = 0;
      vel[i * 3 + 1] = 0;
      vel[i * 3 + 2] = 0;

      sca[i] = 0.2;
      opac[i] = 0;
      life[i] = 0;
    }

    return { positions: pos, velocities: vel, scales: sca, opacities: opac, lifeTimes: life };
  }, [particleCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const emitTimer = useRef(0);
  const particleIndex = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    emitTimer.current += delta;

    // Emit new smoke puffs from rear wheels when vehicle is drifting
    if ((isDrifting || driftIntensity > 0.2) && emitTimer.current > 0.04) {
      emitTimer.current = 0;
      const idx = particleIndex.current;
      particleIndex.current = (particleIndex.current + 1) % particleCount;

      // Spawn near left or right rear wheel
      const isRight = idx % 2 === 0;
      const wheelOffsetLocal = new THREE.Vector3(
        isRight ? 0.9 : -0.9,
        0.1,
        -1.4
      );

      // Rotate wheel offset by car rotation
      wheelOffsetLocal.applyAxisAngle(new THREE.Vector3(0, 1, 0), carRotationY);

      positions[idx * 3] = carPosition[0] + wheelOffsetLocal.x + (Math.random() - 0.5) * 0.2;
      positions[idx * 3 + 1] = 0.15 + Math.random() * 0.1;
      positions[idx * 3 + 2] = carPosition[2] + wheelOffsetLocal.z + (Math.random() - 0.5) * 0.2;

      // Velocity: push outwards and backwards relative to drift
      const speed = 1.2 + driftIntensity * 2.0;
      velocities[idx * 3] = (Math.random() - 0.5) * 0.8 + (isRight ? 0.6 : -0.6) * driftIntensity;
      velocities[idx * 3 + 1] = 0.4 + Math.random() * 0.4;
      velocities[idx * 3 + 2] = -speed + (Math.random() - 0.5) * 0.5;

      scales[idx] = 0.35 + Math.random() * 0.2;
      opacities[idx] = 0.65;
      lifeTimes[idx] = 1.0; // 1 second lifetime
    }

    // Update and animate existing smoke particles
    for (let i = 0; i < particleCount; i++) {
      if (lifeTimes[i] > 0) {
        lifeTimes[i] -= delta * 1.2;

        positions[i * 3] += velocities[i * 3] * delta;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * delta;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * delta;

        scales[i] += delta * 1.5; // expand puff
        opacities[i] = Math.max(0, lifeTimes[i] * 0.55);

        dummy.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
        dummy.scale.set(scales[i], scales[i] * 0.8, scales[i]);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      } else {
        dummy.position.set(0, -100, 0);
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[null, null, particleCount]}
      frustumCulled={false}
    >
      <sphereGeometry args={[0.5, 8, 8]} />
      <meshStandardMaterial
        color="#e2e8f0"
        transparent
        opacity={0.35}
        roughness={0.9}
        depthWrite={false}
      />
    </instancedMesh>
  );
}
