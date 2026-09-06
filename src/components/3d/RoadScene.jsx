import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function RoadScene({ speed = 1.0, curveOffset = 0, roadGlowColor = "#00f0ff" }) {
  const dashesRef = useRef();
  const streetlightsRef = useRef();
  const roadSegmentCount = 30;

  // Generate lane marking dashes
  const dashPositions = useMemo(() => {
    const arr = [];
    for (let i = 0; i < roadSegmentCount; i++) {
      arr.push([0, 0.02, (i - roadSegmentCount / 2) * 2.5]);
    }
    return arr;
  }, [roadSegmentCount]);

  useFrame((state, delta) => {
    if (dashesRef.current) {
      dashesRef.current.children.forEach((child) => {
        child.position.z -= delta * (12.0 * speed);
        // Loop back when passing behind camera
        if (child.position.z < -25) {
          child.position.z += roadSegmentCount * 2.5;
        }
        // Offset lane markings according to curve
        const zNorm = (child.position.z + 20) / 40;
        child.position.x = Math.sin(zNorm * Math.PI) * curveOffset * 1.8;
      });
    }

    if (streetlightsRef.current) {
      streetlightsRef.current.children.forEach((child) => {
        child.position.z -= delta * (12.0 * speed);
        if (child.position.z < -30) {
          child.position.z += 60;
        }
      });
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Main Asphalt Highway Surface */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 80]} />
        <meshStandardMaterial
          color="#090d15"
          roughness={0.65}
          metalness={0.4}
        />
      </mesh>

      {/* Road Shoulders / Curbs */}
      <mesh position={[-6.2, 0.04, 0]}>
        <boxGeometry args={[0.4, 0.12, 80]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[6.2, 0.04, 0]}>
        <boxGeometry args={[0.4, 0.12, 80]} />
        <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.25} />
      </mesh>

      {/* Moving Glowing Center Line Dashes */}
      <group ref={dashesRef}>
        {dashPositions.map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.22, 1.4]} />
            <meshBasicMaterial color="#ffffff" opacity={0.8} transparent />
          </mesh>
        ))}
      </group>

      {/* Streetlights with pools of light */}
      <group ref={streetlightsRef}>
        {[-20, 0, 20, 40].map((z, idx) => (
          <group key={idx} position={[idx % 2 === 0 ? -6.8 : 6.8, 0, z]}>
            {/* Pole */}
            <mesh position={[0, 2.5, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 5, 8]} />
              <meshStandardMaterial color="#1e293b" metalness={0.8} />
            </mesh>
            {/* Lamp Arm */}
            <mesh position={[idx % 2 === 0 ? 0.6 : -0.6, 4.9, 0]} rotation={[0, 0, idx % 2 === 0 ? -0.4 : 0.4]}>
              <cylinderGeometry args={[0.06, 0.06, 1.4, 8]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
            {/* Glowing Lamp Head */}
            <mesh position={[idx % 2 === 0 ? 1.1 : -1.1, 4.7, 0]}>
              <boxGeometry args={[0.3, 0.1, 0.4]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
            {/* Downward Light Glow Cone */}
            <spotLight
              position={[idx % 2 === 0 ? 1.1 : -1.1, 4.6, 0]}
              target-position={[idx % 2 === 0 ? 2 : -2, 0, 0]}
              angle={0.6}
              penumbra={0.8}
              intensity={2.0}
              color="#38bdf8"
              distance={12}
            />
          </group>
        ))}
      </group>

      {/* Atmospheric Horizon Skyline Silhouette */}
      <group position={[0, 0, -38]}>
        {[-14, -9, -4, 2, 8, 13].map((x, idx) => (
          <mesh key={idx} position={[x, (idx % 3 + 2) * 1.5, 0]}>
            <boxGeometry args={[3.2, (idx % 3 + 2) * 3, 1]} />
            <meshBasicMaterial color="#05080f" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
