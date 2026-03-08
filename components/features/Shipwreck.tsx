'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

export const Shipwreck = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  // Create a simple ship shape
  const bodyGeometry = useMemo(() => new THREE.BoxGeometry(2, 0.5, 0.8), []);
  const mastGeometry = useMemo(() => new THREE.CylinderGeometry(0.05, 0.05, 1, 8), []);
  
  return (
    <group ref={meshRef} position={[-3, -2.5, 0]} rotation={[0, Math.PI / 4, 0]}>
      {/* Ship body - broken on the left side */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 0.5, 0.8]} />
        <meshStandardMaterial color="#8B4513" roughness={0.8} metalness={0.1} />
      </mesh>
      
      {/* Broken mast */}
      <mesh position={[0.5, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
        <meshStandardMaterial color="#8B4513" roughness={0.8} metalness={0.1} />
      </mesh>
      
      {/* 'seabench' lettering along the side */}
      <Text
        position={[0, 0, 0.41]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        seabench
      </Text>
    </group>
  );
};
