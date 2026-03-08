'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const OrangeFish = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  // Create a simple clownfish shape
  const bodyGeometry = useMemo(() => new THREE.SphereGeometry(0.2, 16, 16), []);
  const tailGeometry = useMemo(() => new THREE.ConeGeometry(0.1, 0.3, 8), []);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Swimming movement - mostly bottom right
    const speed = 0.8;
    const amplitude = 0.5;
    
    // Position - bottom right
    meshRef.current.position.x = 3 + Math.sin(time * speed) * amplitude;
    meshRef.current.position.y = -2 + Math.cos(time * speed * 0.5) * amplitude * 0.5;
    meshRef.current.position.z = 1 + Math.sin(time * speed * 0.3) * amplitude;
    
    // Rotation
    meshRef.current.rotation.y = Math.atan2(
      Math.cos(time * speed) * amplitude,
      -Math.sin(time * speed) * amplitude
    );
    
    // Tail movement
    meshRef.current.rotation.z = Math.sin(time * 10) * 0.1;
  });

  return (
    <group ref={meshRef}>
      {/* Body - Orange with white stripes */}
      <mesh geometry={bodyGeometry}>
        <meshStandardMaterial color="#FF8A65" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* White stripes */}
      <mesh position={[0.05, 0, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.1, 16]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Tail - Orange */}
      <mesh geometry={tailGeometry} position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#FF8A65" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.15, 0.05, 0.1]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[0.15, 0.05, -0.1]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="black" />
      </mesh>
    </group>
  );
};
