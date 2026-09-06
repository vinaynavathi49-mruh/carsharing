import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DrivingCar({
  vehicleType = 'supercar', // supercar, sedan, suv, electric
  color = '#00F0FF',
  steeringAngle = 0, // front wheel angle in radians
  speed = 1.0,
  bodyRoll = 0, // roll on Z axis
  bodyPitch = 0, // pitch on X axis
  headlightsOn = true
}) {
  const carGroup = useRef();
  const wheelFL = useRef();
  const wheelFR = useRef();
  const wheelRL = useRef();
  const wheelRR = useRef();

  useFrame((state, delta) => {
    // Wheel spin speed
    const spin = delta * (14.0 * speed);
    if (wheelFL.current) wheelFL.current.rotation.x += spin;
    if (wheelFR.current) wheelFR.current.rotation.x += spin;
    if (wheelRL.current) wheelRL.current.rotation.x += spin;
    if (wheelRR.current) wheelRR.current.rotation.x += spin;

    // Apply front wheel steering angle around Y axis
    if (wheelFL.current) wheelFL.current.rotation.y = steeringAngle;
    if (wheelFR.current) wheelFR.current.rotation.y = steeringAngle;

    // Apply suspension dynamic roll & pitch to the car chassis
    if (carGroup.current) {
      carGroup.current.rotation.z = THREE.MathUtils.lerp(carGroup.current.rotation.z, bodyRoll, 0.1);
      carGroup.current.rotation.x = THREE.MathUtils.lerp(carGroup.current.rotation.x, bodyPitch, 0.1);
      // Subtle natural suspension bounce
      carGroup.current.position.y = 0.35 + Math.sin(state.clock.elapsedTime * (8.0 * speed)) * 0.015;
    }
  });

  const bodyMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: color,
    metalness: 0.88,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  }), [color]);

  const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#080c14",
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.8,
    thickness: 0.5,
    transparent: true,
    opacity: 0.9,
  }), []);

  const carbonMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#111827",
    roughness: 0.45,
    metalness: 0.6,
  }), []);

  const rimMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#f1f5f9",
    metalness: 0.95,
    roughness: 0.1,
  }), []);

  const tireMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#18181b",
    roughness: 0.85,
  }), []);

  const lightMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: headlightsOn ? "#38bdf8" : "#334155",
  }), [headlightsOn]);

  const tailMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: "#ef4444",
  }), []);

  return (
    <group ref={carGroup} position={[0, 0.35, 0]}>
      {/* Dynamic Chassis Body based on vehicle type */}
      {vehicleType === 'supercar' && (
        <group>
          {/* Main Lower Body */}
          <mesh position={[0, 0.22, 0]} material={bodyMat} castShadow>
            <boxGeometry args={[1.9, 0.32, 4.3]} />
          </mesh>
          {/* Front Sloped Hood */}
          <mesh position={[0, 0.18, 1.7]} rotation={[-0.18, 0, 0]} material={bodyMat} castShadow>
            <boxGeometry args={[1.82, 0.2, 1.2]} />
          </mesh>
          {/* Carbon Splitter */}
          <mesh position={[0, 0.05, 2.2]} material={carbonMat}>
            <boxGeometry args={[1.9, 0.06, 0.45]} />
          </mesh>
          {/* Aerodynamic Cockpit Glass */}
          <mesh position={[0, 0.62, -0.2]} material={glassMat} castShadow>
            <boxGeometry args={[1.45, 0.48, 2.1]} />
          </mesh>
          {/* Roof */}
          <mesh position={[0, 0.87, -0.2]} material={bodyMat}>
            <boxGeometry args={[1.35, 0.04, 1.7]} />
          </mesh>
          {/* Rear Deck */}
          <mesh position={[0, 0.32, -1.5]} rotation={[0.1, 0, 0]} material={carbonMat}>
            <boxGeometry args={[1.75, 0.16, 1.3]} />
          </mesh>
          {/* GT Wing */}
          <group position={[0, 0.72, -1.95]}>
            <mesh material={carbonMat}>
              <boxGeometry args={[1.85, 0.04, 0.35]} />
            </mesh>
            <mesh position={[-0.55, -0.18, 0]} material={carbonMat}>
              <boxGeometry args={[0.04, 0.36, 0.12]} />
            </mesh>
            <mesh position={[0.55, -0.18, 0]} material={carbonMat}>
              <boxGeometry args={[0.04, 0.36, 0.12]} />
            </mesh>
          </group>
        </group>
      )}

      {vehicleType === 'sedan' && (
        <group>
          {/* Luxury Sedan Body */}
          <mesh position={[0, 0.3, 0]} material={bodyMat} castShadow>
            <boxGeometry args={[1.95, 0.42, 4.6]} />
          </mesh>
          <mesh position={[0, 0.25, 1.8]} rotation={[-0.12, 0, 0]} material={bodyMat} castShadow>
            <boxGeometry args={[1.88, 0.22, 1.2]} />
          </mesh>
          {/* Cabin */}
          <mesh position={[0, 0.76, -0.1]} material={glassMat} castShadow>
            <boxGeometry args={[1.55, 0.52, 2.5]} />
          </mesh>
          <mesh position={[0, 1.03, -0.1]} material={bodyMat}>
            <boxGeometry args={[1.48, 0.04, 2.0]} />
          </mesh>
        </group>
      )}

      {vehicleType === 'suv' && (
        <group>
          {/* Rugged SUV Body */}
          <mesh position={[0, 0.45, 0]} material={bodyMat} castShadow>
            <boxGeometry args={[2.05, 0.55, 4.4]} />
          </mesh>
          <mesh position={[0, 0.4, 1.7]} material={bodyMat} castShadow>
            <boxGeometry args={[1.98, 0.4, 1.1]} />
          </mesh>
          {/* Tall Cabin */}
          <mesh position={[0, 0.98, -0.1]} material={glassMat} castShadow>
            <boxGeometry args={[1.75, 0.65, 2.7]} />
          </mesh>
          <mesh position={[0, 1.32, -0.1]} material={bodyMat}>
            <boxGeometry args={[1.7, 0.06, 2.6]} />
          </mesh>
          {/* Roof Rails */}
          <mesh position={[-0.78, 1.38, -0.1]} material={carbonMat}>
            <boxGeometry args={[0.06, 0.06, 2.4]} />
          </mesh>
          <mesh position={[0.78, 1.38, -0.1]} material={carbonMat}>
            <boxGeometry args={[0.06, 0.06, 2.4]} />
          </mesh>
        </group>
      )}

      {vehicleType === 'electric' && (
        <group>
          {/* Sleek Gran Turismo EV Body */}
          <mesh position={[0, 0.25, 0]} material={bodyMat} castShadow>
            <boxGeometry args={[1.96, 0.34, 4.5]} />
          </mesh>
          <mesh position={[0, 0.2, 1.75]} rotation={[-0.2, 0, 0]} material={bodyMat} castShadow>
            <boxGeometry args={[1.88, 0.2, 1.2]} />
          </mesh>
          <mesh position={[0, 0.66, -0.15]} material={glassMat} castShadow>
            <boxGeometry args={[1.5, 0.5, 2.4]} />
          </mesh>
          <mesh position={[0, 0.92, -0.15]} material={bodyMat}>
            <boxGeometry args={[1.42, 0.04, 2.0]} />
          </mesh>
        </group>
      )}

      {/* Headlights & Active Forward Spotlight Cones */}
      <mesh position={[-0.65, 0.24, 2.18]} rotation={[0, 0.15, 0]} material={lightMat}>
        <boxGeometry args={[0.45, 0.08, 0.1]} />
      </mesh>
      <mesh position={[0.65, 0.24, 2.18]} rotation={[0, -0.15, 0]} material={lightMat}>
        <boxGeometry args={[0.45, 0.08, 0.1]} />
      </mesh>

      {headlightsOn && (
        <>
          <spotLight
            position={[-0.65, 0.3, 2.2]}
            target-position={[-0.65, 0, 10]}
            angle={0.45}
            penumbra={0.7}
            intensity={3.5}
            color="#38bdf8"
            distance={20}
          />
          <spotLight
            position={[0.65, 0.3, 2.2]}
            target-position={[0.65, 0, 10]}
            angle={0.45}
            penumbra={0.7}
            intensity={3.5}
            color="#38bdf8"
            distance={20}
          />
        </>
      )}

      {/* Full-width Rear Cyber Light Strip */}
      <mesh position={[0, 0.32, -2.18]} material={tailMat}>
        <boxGeometry args={[1.78, 0.06, 0.08]} />
      </mesh>

      {/* Wheels with Independent Front Steering Assemblies */}
      {/* Front Left */}
      <group position={[-0.98, 0.14, 1.35]}>
        <group ref={wheelFL}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
            <cylinderGeometry args={[0.24, 0.24, 0.25, 12]} />
          </mesh>
        </group>
      </group>

      {/* Front Right */}
      <group position={[0.98, 0.14, 1.35]}>
        <group ref={wheelFR}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
            <cylinderGeometry args={[0.24, 0.24, 0.25, 12]} />
          </mesh>
        </group>
      </group>

      {/* Rear Left */}
      <group position={[-0.98, 0.16, -1.35]}>
        <group ref={wheelRL}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.28, 24]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
            <cylinderGeometry args={[0.25, 0.25, 0.29, 12]} />
          </mesh>
        </group>
      </group>

      {/* Rear Right */}
      <group position={[0.98, 0.16, -1.35]}>
        <group ref={wheelRR}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat} castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.28, 24]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
            <cylinderGeometry args={[0.25, 0.25, 0.29, 12]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
