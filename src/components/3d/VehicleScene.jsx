import React, { useRef, useState, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import DrivingCar from './DrivingCar';
import RoadScene from './RoadScene';
import SmokeEffect from './SmokeEffect';
import CinematicCamera from './CinematicCamera';

function SceneSimulation({
  activeAct = 1,
  actProgress = 0,
  vehicleType = 'supercar',
  carColor = '#00F0FF',
  manualSteering = 0,
  manualThrottle = 1.0,
  isDriftMode = false,
  mousePos = { x: 0, y: 0 }
}) {
  const carRef = useRef();

  // Kinematic state
  const [kinematics, setKinematics] = useState({
    position: [0, 0, 0],
    rotationY: 0,
    steeringAngle: 0,
    bodyRoll: 0,
    bodyPitch: 0,
    speed: 1.0,
    isDrifting: false,
    driftIntensity: 0,
    isAccelerating: false,
    curveOffset: 0
  });

  useFrame((state, delta) => {
    let targetX = 0;
    let targetZ = 0;
    let targetRotY = 0;
    let targetSteering = manualSteering;
    let targetRoll = 0;
    let targetPitch = 0;
    let speed = 1.0 * manualThrottle;
    let isDrifting = isDriftMode;
    let driftIntensity = isDriftMode ? 1.0 : 0;
    let isAccelerating = false;
    let curveOffset = 0;

    // Orchestrate 5 cinematic narrative acts
    if (activeAct === 1) {
      // Act 1: Car approaches from distance and settles
      targetZ = THREE.MathUtils.lerp(-8.0, 0.0, Math.min(1, actProgress * 1.4));
      targetX = mousePos.x * 0.4;
      targetRotY = mousePos.x * 0.08;
      targetPitch = actProgress < 0.6 ? 0.08 : -0.04; // pitch up during acceleration
      speed = 1.5;
      isAccelerating = actProgress < 0.6;
    } else if (activeAct === 2) {
      // Act 2: Cornering along a curved road
      curveOffset = Math.sin(actProgress * Math.PI) * 1.5;
      targetX = curveOffset;
      targetRotY = -0.25 * Math.sin(actProgress * Math.PI);
      targetSteering = 0.35 * Math.sin(actProgress * Math.PI);
      targetRoll = -0.12 * Math.sin(actProgress * Math.PI); // body roll
      speed = 1.8;
    } else if (activeAct === 3) {
      // Act 3: Controlled Power Drift!
      const driftProg = actProgress;
      targetX = Math.sin(driftProg * Math.PI) * 2.2 - 0.5;
      targetRotY = 0.55 * Math.sin(driftProg * Math.PI); // rear slides outward
      targetSteering = -0.45 * Math.sin(driftProg * Math.PI); // counter-steer
      targetRoll = 0.15 * Math.sin(driftProg * Math.PI);
      isDrifting = true;
      driftIntensity = Math.sin(driftProg * Math.PI);
      speed = 2.0;
    } else if (activeAct === 4) {
      // Act 4: High velocity straightaway sprint
      targetZ = THREE.MathUtils.lerp(0.0, 4.0, actProgress);
      targetX = mousePos.x * 0.3;
      targetPitch = 0.06;
      speed = 2.8;
      isAccelerating = true;
    } else {
      // Act 5: Showcase stance
      targetZ = 0.5;
      targetRotY = -0.4 + mousePos.x * 0.2;
      targetX = 0;
      speed = 0.8;
    }

    // Smooth kinematics update
    setKinematics({
      position: [
        THREE.MathUtils.lerp(kinematics.position[0], targetX, delta * 5),
        0,
        THREE.MathUtils.lerp(kinematics.position[2], targetZ, delta * 5)
      ],
      rotationY: THREE.MathUtils.lerp(kinematics.rotationY, targetRotY, delta * 6),
      steeringAngle: THREE.MathUtils.lerp(kinematics.steeringAngle, targetSteering, delta * 8),
      bodyRoll: THREE.MathUtils.lerp(kinematics.bodyRoll, targetRoll, delta * 6),
      bodyPitch: THREE.MathUtils.lerp(kinematics.bodyPitch, targetPitch, delta * 6),
      speed,
      isDrifting,
      driftIntensity,
      isAccelerating,
      curveOffset
    });
  });

  return (
    <>
      <CinematicCamera
        activeAct={activeAct}
        actProgress={actProgress}
        carPosition={kinematics.position}
        isAccelerating={kinematics.isAccelerating}
        isDrifting={kinematics.isDrifting}
        mousePos={mousePos}
      />

      {/* Atmospheric Key Lights */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[6, 8, 6]}
        intensity={1.8}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-6, 4, -4]}
        intensity={1.2}
        color="#00f0ff"
      />
      <pointLight position={[0, 4, 2]} intensity={1.5} color="#38bdf8" />

      {/* Dynamic Road Environment */}
      <RoadScene
        speed={kinematics.speed}
        curveOffset={kinematics.curveOffset}
      />

      {/* The Moving Vehicle */}
      <group
        ref={carRef}
        position={kinematics.position}
        rotation={[0, kinematics.rotationY, 0]}
      >
        <DrivingCar
          vehicleType={vehicleType}
          color={carColor}
          steeringAngle={kinematics.steeringAngle}
          speed={kinematics.speed}
          bodyRoll={kinematics.bodyRoll}
          bodyPitch={kinematics.bodyPitch}
          headlightsOn={true}
        />
      </group>

      {/* Tire Smoke Simulation on Drift */}
      <SmokeEffect
        isDrifting={kinematics.isDrifting}
        driftIntensity={kinematics.driftIntensity}
        carPosition={kinematics.position}
        carRotationY={kinematics.rotationY}
      />

      {/* Ground Reflection Floor */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 40]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={512}
          mirror={0.65}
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
    </>
  );
}

export default function VehicleScene({
  activeAct = 1,
  actProgress = 0,
  vehicleType = 'supercar',
  carColor = '#00F0FF',
  manualSteering = 0,
  manualThrottle = 1.0,
  isDriftMode = false
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setMousePos({ x, y });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="w-full h-full relative cursor-grab active:cursor-grabbing overflow-hidden"
    >
      <Suspense
        fallback={
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-dark-950">
            <div className="w-12 h-12 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
            <span className="text-xs font-mono text-cyan-400">Loading Cinematic Automotive Engine...</span>
          </div>
        }
      >
        <Canvas
          shadows
          camera={{ position: [3.8, 1.8, 4.5], fov: 48 }}
          gl={{ antialias: true, alpha: true }}
          className="w-full h-full"
        >
          <SceneSimulation
            activeAct={activeAct}
            actProgress={actProgress}
            vehicleType={vehicleType}
            carColor={carColor}
            manualSteering={manualSteering}
            manualThrottle={manualThrottle}
            isDriftMode={isDriftMode}
            mousePos={mousePos}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
