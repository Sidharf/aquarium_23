'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';

export const Plant = () => {
  const meshRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const { viewport } = useThree();
  
  // Create a simple plant shape with multiple leaves
  const leaves = useMemo(() => {
    const l = [];
    for (let i = 0; i < 5; i++) {
      l.push({
        position: [0, i * 0.3, 0],
        rotation: [0, (Math.PI * 2 / 5) * i, 0],
        scale: [0.1, 0.5, 0.1],
        color: '#4CD3A1',
      });
    }
    return l;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Natural swaying movement
    const sway = Math.sin(time * 1.5) * 0.1;
    
    // Elastic effect on drag release
    if (isDragging) {
      meshRef.current.rotation.z = dragOffset;
    } else {
      // Swing back with elastic effect
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, sway, 0.1);
    }
  });

  return (
    <group 
      ref={meshRef} 
      position={[3.5, -2.8, 0]} 
      onPointerDown={(e) => { e.stopPropagation(); setIsDragging(true); }}
      onPointerUp={(e) => { e.stopPropagation(); setIsDragging(false); }}
      onPointerMove={(e) => {
        if (isDragging) {
          const x = (e.clientX / window.innerWidth) * 2 - 1;
          setDragOffset(x * Math.PI / 4);
        }
      }}
    >
      {/* Plant stock */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
        <meshStandardMaterial color="#4CD3A1" roughness={0.8} metalness={0.1} />
      </mesh>
      
      {/* Leaves */}
      {leaves.map((l, i) => (
        <mesh key={i} position={l.position as [number, number, number]} rotation={l.rotation as [number, number, number]} scale={l.scale as [number, number, number]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color={l.color} roughness={0.8} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
};
