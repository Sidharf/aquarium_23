'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import { Suspense, useState, useEffect } from 'react';
import { Waterline } from '@/components/features/Waterline';
import { TankFilter } from '@/components/features/TankFilter';
import { BlueFish } from '@/components/features/BlueFish';
import { OrangeFish } from '@/components/features/OrangeFish';
import { Shipwreck } from '@/components/features/Shipwreck';
import { Pebbles } from '@/components/features/Pebbles';
import { Plant } from '@/components/features/Plant';

export default function AquariumScreen() {
  const [isFilterOn, setIsFilterOn] = useState(true);
  const [scumOpacity, setScumOpacity] = useState(0);

  // Handle scum accumulation when filter is off
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!isFilterOn) {
      interval = setInterval(() => {
        setScumOpacity((prev) => Math.min(prev + 0.1, 0.8));
      }, 1000); // 10 seconds to full scum (0.1 * 10 = 1.0)
    } else {
      setScumOpacity((prev) => Math.max(prev - 0.2, 0));
    }
    return () => clearInterval(interval);
  }, [isFilterOn]);

  return (
    <div className="w-full h-screen bg-[#F7F9FB] flex flex-col items-center justify-center">
      <div className="w-full h-full relative">
        <Canvas shadows>
          <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 0, 10]} />
            <OrbitControls enablePan={false} minDistance={5} maxDistance={15} />
            
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} castShadow />
            <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <Environment preset="city" />
            
            {/* Tank Glass - Scum layer */}
            <mesh position={[0, 0, 2.1]}>
              <planeGeometry args={[10, 6]} />
              <meshPhysicalMaterial
                color="#4CD3A1"
                transparent
                opacity={scumOpacity}
                roughness={0.1}
                metalness={0.1}
              />
            </mesh>
            
            {/* Tank Structure */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[10, 6, 4]} />
              <meshStandardMaterial color="#E6EAF0" transparent opacity={0.2} metalness={0.5} roughness={0.1} side={THREE.BackSide} />
            </mesh>
            
            {/* Features */}
            <Waterline />
            <TankFilter isOn={isFilterOn} onToggle={() => setIsFilterOn(!isFilterOn)} />
            <BlueFish />
            <OrangeFish />
            <Shipwreck />
            <Pebbles />
            <Plant />
            
            {/* Background */}
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          </Suspense>
        </Canvas>
        
        {/* UI Overlay */}
        <div className="absolute top-4 left-4 p-4 bg-white/80 backdrop-blur-md rounded-lg shadow-lg border border-[#E6EAF0]">
          <h1 className="text-2xl font-bold text-[#1F2933]">Aquarium 23</h1>
          <p className="text-sm text-[#6B7280]">Interactive 3D Scene</p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isFilterOn ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-sm font-medium text-[#1F2933]">Filter: {isFilterOn ? 'Active' : 'Inactive'}</span>
            </div>
            {scumOpacity > 0 && (
              <div className="text-xs text-[#FF8A65]">Scum Accumulating: {Math.round(scumOpacity * 100)}%</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import * as THREE from 'three';
