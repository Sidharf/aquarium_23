'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const Pebbles = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  // Create 50 pebbles with random positions and sizes
  const pebbles = useMemo(() => {
    const p = [];
    for (let i = 0; i < 50; i++) {
      p.push({
        position: [THREE.MathUtils.randFloat(-4.5, 4.5), -2.9, THREE.MathUtils.randFloat(-1.5, 1.5)],
        scale: [THREE.MathUtils.randFloat(0.1, 0.3), THREE.MathUtils.randFloat(0.05, 0.15), THREE.MathUtils.randFloat(0.1, 0.3)],
        color: i % 2 === 0 ? '#D2B48C' : '#C0C0C0',
      });
    }
    return p;
  }, []);

  return (
    <group ref={meshRef}>
      {pebbles.map((p, i) => (
        <mesh key={i} position={p.position as [number, number, number]} scale={p.scale as [number, number, number]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color={p.color} roughness={0.8} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
};
