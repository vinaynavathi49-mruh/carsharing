import React, { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshReflectorMaterial, Stage } from '@react-three/drei';
import * as THREE from 'three';
import { RotateCw, Sun, Sparkles, RefreshCcw } from 'lucide-react';

const PAINT_FINISHES = [
  { name: 'Cyber Cyan', hex: '#00F0FF' },
  { name: 'Midnight Onyx', hex: '#0B0F17' },
  { name: 'Rosso Corsa', hex: '#E11D48' },
  { name: 'Pearl Diamond', hex: '#F8FAFC' },
  { name: 'Satin Gold', hex: '#EAB308' },
  { name: 'Emerald British', hex: '#059669' },
];

function ViewerCarModel({ color, headlightsOn, autoRotate }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: color,
    metalness: 0.88,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: "#0a0e17",
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.75,
    thickness: 0.4,
    transparent: true,
    opacity: 0.9,
  });

  const carbonMaterial = new THREE.MeshStandardMaterial({
    color: "#18181b",
    roughness: 0.5,
    metalness: 0.6,
  });

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: "#f1f5f9",
    metalness: 0.95,
    roughness: 0.1,
  });

  const tireMaterial = new THREE.MeshStandardMaterial({
    color: "#18181b",
    roughness: 0.85,
  });

  const lightMaterial = new THREE.MeshBasicMaterial({
    color: headlightsOn ? "#38bdf8" : "#334155",
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Lower Main Chassis */}
      <mesh position={[0, 0.35, 0]} material={bodyMaterial} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.35, 4.3]} />
      </mesh>

      {/* Aerodynamic Front Nose */}
      <mesh position={[0, 0.28, 1.8]} rotation={[-0.15, 0, 0]} material={bodyMaterial} castShadow>
        <boxGeometry args={[1.82, 0.22, 1.1]} />
      </mesh>

      {/* Splitter */}
      <mesh position={[0, 0.12, 2.2]} material={carbonMaterial}>
        <boxGeometry args={[1.88, 0.06, 0.4]} />
      </mesh>

      {/* Cockpit */}
      <mesh position={[0, 0.75, -0.2]} material={glassMaterial} castShadow>
        <boxGeometry args={[1.45, 0.5, 2.1]} />
      </mesh>
      <mesh position={[0, 1.01, -0.2]} material={bodyMaterial}>
        <boxGeometry args={[1.35, 0.05, 1.7]} />
      </mesh>

      {/* Rear Deck */}
      <mesh position={[0, 0.48, -1.5]} rotation={[0.1, 0, 0]} material={carbonMaterial}>
        <boxGeometry args={[1.75, 0.18, 1.3]} />
      </mesh>

      {/* Rear Spoiler */}
      <group position={[0, 0.85, -2.0]}>
        <mesh position={[0, 0.05, 0]} material={carbonMaterial}>
          <boxGeometry args={[1.85, 0.04, 0.35]} />
        </mesh>
        <mesh position={[-0.55, -0.2, 0]} material={carbonMaterial}>
          <boxGeometry args={[0.04, 0.4, 0.15]} />
        </mesh>
        <mesh position={[0.55, -0.2, 0]} material={carbonMaterial}>
          <boxGeometry args={[0.04, 0.4, 0.15]} />
        </mesh>
      </group>

      {/* Headlights */}
      <mesh position={[-0.65, 0.36, 2.16]} rotation={[0, 0.2, 0]} material={lightMaterial}>
        <boxGeometry args={[0.45, 0.08, 0.1]} />
      </mesh>
      <mesh position={[0.65, 0.36, 2.16]} rotation={[0, -0.2, 0]} material={lightMaterial}>
        <boxGeometry args={[0.45, 0.08, 0.1]} />
      </mesh>

      {/* Tail Light Bar */}
      <mesh position={[0, 0.45, -2.16]} material={new THREE.MeshBasicMaterial({ color: "#ef4444" })}>
        <boxGeometry args={[1.75, 0.06, 0.08]} />
      </mesh>

      {/* Wheels */}
      {[
        [-0.98, 0.28, 1.35],
        [0.98, 0.28, 1.35],
        [-0.98, 0.30, -1.35],
        [0.98, 0.30, -1.35]
      ].map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={tireMaterial} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.25, 24]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
            <cylinderGeometry args={[0.24, 0.24, 0.26, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function InteractiveCarViewer({ defaultColor = '#00F0FF', carName = "Vehicle 3D Studio" }) {
  const [paintColor, setPaintColor] = useState(defaultColor);
  const [headlightsOn, setHeadlightsOn] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const controlsRef = useRef();

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="relative w-full h-[450px] sm:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-b from-dark-900 to-dark-950 border border-white/10 shadow-2xl">
      {/* Top Studio Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-dark-900/80 border border-white/10 backdrop-blur-md pointer-events-auto">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white uppercase tracking-wider">{carName}</span>
        </div>

        {/* Action Toggles */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setHeadlightsOn(!headlightsOn)}
            className={`p-2 rounded-xl border backdrop-blur-md transition-all text-xs font-medium flex items-center gap-1.5 ${
              headlightsOn
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                : 'bg-dark-900/80 border-white/10 text-slate-400 hover:text-white'
            }`}
            title="Toggle Headlights"
          >
            <Sun className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">LEDs {headlightsOn ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-2 rounded-xl border backdrop-blur-md transition-all text-xs font-medium flex items-center gap-1.5 ${
              autoRotate
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                : 'bg-dark-900/80 border-white/10 text-slate-400 hover:text-white'
            }`}
            title="Toggle 360 Spin"
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
            <span className="hidden sm:inline">360° Spin</span>
          </button>

          <button
            onClick={handleResetCamera}
            className="p-2 rounded-xl bg-dark-900/80 border border-white/10 backdrop-blur-md text-slate-400 hover:text-white transition-colors"
            title="Reset Angle"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3D Canvas */}
      <Suspense
        fallback={
          <div className="w-full h-full flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
            <span className="text-xs font-mono text-slate-400">Loading 3D Car Studio...</span>
          </div>
        }
      >
        <Canvas
          shadows
          camera={{ position: [3.5, 1.8, 4.2], fov: 45 }}
          gl={{ antialias: true }}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[6, 8, 6]} intensity={1.5} castShadow />
          <directionalLight position={[-6, 5, -4]} intensity={1.0} color="#38bdf8" />
          <pointLight position={[0, 4, 0]} intensity={1.0} />

          <ViewerCarModel color={paintColor} headlightsOn={headlightsOn} autoRotate={autoRotate} />

          {/* Reflective Stage Floor */}
          <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[25, 25]} />
            <MeshReflectorMaterial
              blur={[300, 100]}
              resolution={512}
              mirror={0.7}
              mixBlur={0.8}
              mixStrength={1.5}
              roughness={0.3}
              depthScale={1.2}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#0f1522"
              metalness={0.7}
            />
          </mesh>

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            maxDistance={7}
            minDistance={2.5}
            maxPolarAngle={Math.PI / 2 - 0.05}
            minPolarAngle={Math.PI / 6}
            rotateSpeed={0.6}
          />
        </Canvas>
      </Suspense>

      {/* Bottom Finish Palette Customizer */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 p-2 rounded-2xl bg-dark-900/90 border border-white/10 backdrop-blur-xl shadow-2xl">
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider pl-2 pr-1 hidden sm:inline">
          Finish:
        </span>
        <div className="flex items-center gap-2">
          {PAINT_FINISHES.map(finish => (
            <button
              key={finish.name}
              onClick={() => setPaintColor(finish.hex)}
              className={`w-7 h-7 rounded-full border-2 transition-all relative group flex items-center justify-center ${
                paintColor === finish.hex
                  ? 'border-cyan-400 scale-110 shadow-glow-cyan'
                  : 'border-transparent hover:scale-105'
              }`}
              style={{ backgroundColor: finish.hex }}
              title={finish.name}
            >
              {paintColor === finish.hex && (
                <span className="w-1.5 h-1.5 rounded-full bg-white shadow" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
