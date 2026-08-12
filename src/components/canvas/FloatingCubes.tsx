"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const count = 400; // 20x20 grid

function CubesGeometry() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  // Create a reusable dummy object for matrix calculations
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Generate initial positions in a structured 3D grid
  const particles = useMemo(() => {
    const temp = [];
    const gridSize = Math.sqrt(count);
    const spacing = 2;
    const offset = (gridSize * spacing) / 2;

    for (let i = 0; i < count; i++) {
      const x = (i % gridSize) * spacing - offset;
      const y = (Math.floor(i / gridSize) % gridSize) * spacing - offset;
      const z = (Math.random() - 0.5) * 10; // Slight depth variation

      temp.push({ x, y, z, factor: Math.random(), speed: Math.random() * 0.5 + 0.1 });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    particles.forEach((particle, i) => {
      const { x, y, z, factor, speed } = particle;

      // Calculate undulating movement
      const t = (time * speed) + factor * 10;
      
      dummy.position.set(
        x + Math.sin(t) * 0.5,
        y + Math.cos(t * 0.8) * 0.5,
        z
      );
      
      // Individual rotation
      dummy.rotation.set(
        t * 0.5,
        t * 0.3,
        t * 0.2
      );
      
      // Pulsing scale
      const s = Math.max(0.2, Math.sin(t * 2) * 0.2 + 0.5);
      dummy.scale.set(s, s, s);

      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
    
    // Slowly rotate the entire grid
    meshRef.current.rotation.y = Math.sin(time * 0.1) * 0.2;
    meshRef.current.rotation.x = Math.cos(time * 0.1) * 0.1;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      {/* Sleek, dark semi-transparent material */}
      <meshStandardMaterial 
        color="#3b82f6" // blue-500
        roughness={0.2}
        metalness={0.8}
        transparent={true}
        opacity={0.15}
        wireframe={false}
      />
    </instancedMesh>
  );
}

export default function FloatingCubes() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} color="#0ea5e9" />
        <directionalLight position={[-10, -10, -10]} intensity={1} color="#6366f1" />
        
        {/* Tilt the grid to give perspective */}
        <group rotation={[-0.4, 0.2, 0]}>
          <CubesGeometry />
        </group>
      </Canvas>
    </div>
  );
}
