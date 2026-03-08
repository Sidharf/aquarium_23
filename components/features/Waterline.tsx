'use client';

import { useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

export const Waterline = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create a wavy surface for the water
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(10, 4, 32, 32);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Animate vertices for wavy effect
    const positions = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const y = Math.sin(x * 1.5 + time) * 0.1 + Math.cos(z * 1.5 + time) * 0.1;
      positions.setY(i, y);
    }
    positions.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, 2.8, 0]}>
      <meshPhysicalMaterial
        color="#3EC6B6"
        transparent
        opacity={0.6}
        roughness={0.1}
        metalness={0.2}
        transmission={0.5}
        thickness={1}
      />
    </mesh>
  );
};
