'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

export const TankFilter = ({ isOn, onToggle }: { isOn: boolean; onToggle: () => void }) => {
  const filterRef = useRef<THREE.Group>(null);
  
  return (
    <group ref={filterRef} position={[-4.5, 2.5, 0]}>
      {/* Filter body - sticking out of the top */}
      <mesh position={[0, 0.5, 0]} onClick={(e) => { e.stopPropagation(); onToggle(); }}>
        <boxGeometry args={[0.5, 1, 0.5]} />
        <meshStandardMaterial color={isOn ? "#FF8A65" : "#6B7280"} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Filter tube - inside the tank */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 4, 16]} />
        <meshStandardMaterial color="#E6EAF0" metalness={0.9} roughness={0.1} transparent opacity={0.8} />
      </mesh>
      
      {/* Switch label */}
      <Text
        position={[0, 1.1, 0]}
        fontSize={0.15}
        color="#1F2933"
        anchorX="center"
        anchorY="middle"
      >
        {isOn ? 'ON' : 'OFF'}
      </Text>
    </group>
  );
};
