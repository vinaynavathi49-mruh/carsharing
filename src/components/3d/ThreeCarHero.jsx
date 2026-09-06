import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshReflectorMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Stylized Futuristic Supercar Model
function StylizedCar({ color = "#00F0FF", headlightsOn = true }) {
  const carGroup = useRef();
  const wheelFL = useRef();
  const wheelFR = useRef();
  const wheelRL = useRef();
  const wheelRR = useRef();

  useFrame((state, delta) => {
    if (carGroup.current) {
      // Subtle float animation
      carGroup.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.04;
    }
    // Rotate wheels
    const rotSpeed = delta * 2;
    if (wheelFL.current) wheelFL.current.rotation.x += rotSpeed;
    if (wheelFR.current) wheelFR.current.rotation.x += rotSpeed;
    if (wheelRL.current) wheelRL.current.rotation.x += rotSpeed;
    if (wheelRR.current) wheelRR.current.rotation.x += rotSpeed;
  });

  const bodyMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: color,
    metalness: 0.85,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  }), [color]);

  const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0f172a",
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.7,
    thickness: 0.5,
    transparent: true,
    opacity: 0.85,
  }), []);

  const carbonMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#111827",
    roughness: 0.4,
    metalness: 0.6,
  }), []);

  const rimMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#e2e8f0",
    metalness: 0.95,
    roughness: 0.1,
  }), []);

  const tireMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#18181b",
    roughness: 0.8,
  }), []);

  const lightMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: headlightsOn ? "#38bdf8" : "#334155",
  }), [headlightsOn]);

  const tailLightMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: "#ef4444",
  }), []);

  return (
    <group ref={carGroup} position={[0, 0.4, 0]} scale={[0.9, 0.9, 0.9]}>
      {/* Lower Main Chassis */}
      <mesh position={[0, 0.35, 0]} material={bodyMaterial} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.35, 4.3]} />
      </mesh>

      {/* Aerodynamic Front Nose / Hood Slope */}
      <mesh position={[0, 0.28, 1.8]} rotation={[-0.15, 0, 0]} material={bodyMaterial} castShadow>
        <boxGeometry args={[1.82, 0.22, 1.1]} />
      </mesh>

      {/* Front Splitter Carbon Fiber */}
      <mesh position={[0, 0.12, 2.2]} material={carbonMaterial}>
        <boxGeometry args={[1.88, 0.06, 0.4]} />
      </mesh>

      {/* Cabin / Cockpit Roof */}
      <mesh position={[0, 0.75, -0.2]} material={glassMaterial} castShadow>
        <boxGeometry args={[1.45, 0.5, 2.1]} />
      </mesh>

      {/* Roof Cap */}
      <mesh position={[0, 1.01, -0.2]} material={bodyMaterial}>
        <boxGeometry args={[1.35, 0.05, 1.7]} />
      </mesh>

      {/* Rear Deck / Engine Bay Cover */}
      <mesh position={[0, 0.48, -1.5]} rotation={[0.1, 0, 0]} material={carbonMaterial}>
        <boxGeometry args={[1.75, 0.18, 1.3]} />
      </mesh>

      {/* Rear High-Downforce GT Wing */}
      <group position={[0, 0.85, -2.0]}>
        <mesh position={[0, 0.05, 0]} material={carbonMaterial}>
          <boxGeometry args={[1.85, 0.04, 0.35]} />
        </mesh>
        {/* Wing Struts */}
        <mesh position={[-0.55, -0.2, 0]} material={carbonMaterial}>
          <boxGeometry args={[0.04, 0.4, 0.15]} />
        </mesh>
        <mesh position={[0.55, -0.2, 0]} material={carbonMaterial}>
          <boxGeometry args={[0.04, 0.4, 0.15]} />
        </mesh>
      </group>

      {/* Rear Diffuser */}
      <mesh position={[0, 0.15, -2.1]} material={carbonMaterial}>
        <boxGeometry args={[1.8, 0.15, 0.3]} />
      </mesh>

      {/* Sleek Headlights */}
      <mesh position={[-0.65, 0.36, 2.16]} rotation={[0, 0.2, 0]} material={lightMaterial}>
        <boxGeometry args={[0.45, 0.08, 0.1]} />
      </mesh>
      <mesh position={[0.65, 0.36, 2.16]} rotation={[0, -0.2, 0]} material={lightMaterial}>
        <boxGeometry args={[0.45, 0.08, 0.1]} />
      </mesh>

      {/* Full-width Rear Cyber Light Bar */}
      <mesh position={[0, 0.45, -2.16]} material={tailLightMaterial}>
        <boxGeometry args={[1.75, 0.06, 0.08]} />
      </mesh>

      {/* Side Skirts */}
      <mesh position={[-0.96, 0.16, 0]} material={carbonMaterial}>
        <boxGeometry args={[0.06, 0.08, 2.8]} />
      </mesh>
      <mesh position={[0.96, 0.16, 0]} material={carbonMaterial}>
        <boxGeometry args={[0.06, 0.08, 2.8]} />
      </mesh>

      {/* Front Left Wheel */}
      <group ref={wheelFL} position={[-0.98, 0.28, 1.35]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={tireMaterial} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.24, 0.24, 0.25, 12]} />
        </mesh>
      </group>

      {/* Front Right Wheel */}
      <group ref={wheelFR} position={[0.98, 0.28, 1.35]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={tireMaterial} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.24, 0.24, 0.25, 12]} />
        </mesh>
      </group>

      {/* Rear Left Wheel */}
      <group ref={wheelRL} position={[-0.98, 0.30, -1.35]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={tireMaterial} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.28, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.25, 0.25, 0.29, 12]} />
        </mesh>
      </group>

      {/* Rear Right Wheel */}
      <group ref={wheelRR} position={[0.98, 0.30, -1.35]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={tireMaterial} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.28, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.25, 0.25, 0.29, 12]} />
        </mesh>
      </group>
    </group>
  );
}

// Particle field generator
function ParticleStorm({ count = 80 }) {
  const points = useRef();

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 6 - 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00f0ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Interactive Scene Composition
function Scene({ carColor = "#00F0FF" }) {
  const groupRef = useRef();

  useFrame(({ mouse }) => {
    if (groupRef.current) {
      // Mouse parallax rotation
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.45 + mouse.x * 0.25,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.08 + mouse.y * 0.08,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[0.08, -0.45, 0]}>
      <Float speed={1.8} rotationIntensity={0.1} floatIntensity={0.2}>
        <StylizedCar color={carColor} />
      </Float>

      {/* Cyberpunk Ground Reflective Stage */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={512}
          mirror={0.6}
          mixBlur={0.8}
          mixStrength={1.5}
          roughness={0.4}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0b0f17"
          metalness={0.8}
        />
      </mesh>

      <ParticleStorm count={70} />
    </group>
  );
}

export default function ThreeCarHero({ carColor = "#00F0FF" }) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center bg-dark-900/50">
            <div className="w-12 h-12 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
          </div>
        }
      >
        <Canvas
          shadows
          camera={{ position: [3.8, 1.8, 4.5], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.7} />
          
          {/* Main Key Lights */}
          <directionalLight
            position={[5, 6, 5]}
            intensity={1.8}
            color="#ffffff"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight
            position={[-5, 4, -3]}
            intensity={1.2}
            color="#00F0FF"
          />
          <pointLight position={[0, 3, 2]} intensity={1.5} color="#38bdf8" />
          
          <Scene carColor={carColor} />
          
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2 - 0.05}
            minPolarAngle={Math.PI / 4}
            maxAzimuthAngle={Math.PI / 3}
            minAzimuthAngle={-Math.PI / 2}
            rotateSpeed={0.5}
          />
        </Canvas>
      </Suspense>

      {/* Floating Control Tip */}
      <div className="absolute bottom-3 right-4 px-3 py-1.5 rounded-lg bg-dark-950/70 border border-white/10 backdrop-blur-md text-[11px] font-mono text-slate-400 pointer-events-none flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        Interactive 3D • Drag to rotate
      </div>
    </div>
  );
}
