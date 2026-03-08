'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const BlueFish = () => {
  const meshRef = useRef<THREE.Group>(null);
  const [isClicked, setIsClicked] = useState(false);
  const [clickTime, setClickTime] = useState(0);
  
  // Create a simple fish shape
  const bodyGeometry = useMemo(() => new THREE.SphereGeometry(0.3, 16, 16), []);
  const tailGeometry = useMemo(() => new THREE.ConeGeometry(0.15, 0.4, 8), []);
  const finGeometry = useMemo(() => new THREE.BoxGeometry(0.1, 0.2, 0.05), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Normal swimming movement
    const speed = isClicked ? 1.5 : 0.5;
    const amplitude = isClicked ? 0.2 : 0.1;
    
    // Position
    meshRef.current.position.x = Math.sin(time * speed) * 2;
    meshRef.current.position.y = Math.cos(time * speed * 0.5) * 1;
    meshRef.current.position.z = Math.sin(time * speed * 0.3) * 1.5;
    
    // Rotation
    meshRef.current.rotation.y = Math.atan2(
      Math.cos(time * speed) * 2,
      -Math.sin(time * speed) * 2
    );
    
    // Wriggle effect on click
    if (isClicked) {
      const elapsed = time - clickTime;
      if (elapsed > 3) {
        setIsClicked(false);
      } else {
        meshRef.current.rotation.z = Math.sin(time * 20) * 0.5;
        meshRef.current.scale.set(1.2, 1.2, 1.2);
      }
    } else {
      meshRef.current.rotation.z = Math.sin(time * 5) * 0.1;
      meshRef.current.scale.set(1, 1, 1);
    }
  });

  return (
    <group ref={meshRef} onClick={(e) => { e.stopPropagation(); setIsClicked(true); setClickTime(THREE.MathUtils.randFloat(0, 1000)); }}>
      {/* Body */}
      <mesh geometry={bodyGeometry}>
        <meshStandardMaterial color="#5DA9FF" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Tail - Yellow */}
      <mesh geometry={tailGeometry} position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#FFEB3B" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Fins - Yellow */}
      <mesh geometry={finGeometry} position={[0, 0.2, 0]}>
        <meshStandardMaterial color="#FFEB3B" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh geometry={finGeometry} position={[0, -0.2, 0]}>
        <meshStandardMaterial color="#FFEB3B" roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.2, 0.1, 0.15]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color={isClicked ? "red" : "white"} />
      </mesh>
      <mesh position={[0.2, 0.1, -0.15]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color={isClicked ? "red" : "white"} />
      </mesh>
    </group>
  );
};
