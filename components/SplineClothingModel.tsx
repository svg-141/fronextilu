'use client';

import { useRef, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, Html } from '@react-three/drei';
import { useClothingStore } from '@/store/clothingStore';
import * as THREE from 'three';

function ClothingModel({ color }: { color: string }) {
  const { scene } = useGLTF('/models/hoodie_copy.glb');
  const modelRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (modelRef.current && color) {
      modelRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (child.material instanceof THREE.MeshStandardMaterial) {
            child.material.color.set(color);
          } else if (Array.isArray(child.material)) {
            child.material.forEach((material) => {
              if (material instanceof THREE.MeshStandardMaterial) {
                material.color.set(color);
              }
            });
          }
        }
      });
    }
  }, [color]);

  return (
    <primitive 
      ref={modelRef}
      object={scene} 
      scale={[1, 1, 1]}
      position={[0, 0, 0]}
    />
  );
}

function LoadingFallback() {
  return (
    <Html center>
      <div className="text-white bg-black bg-opacity-50 p-2 rounded">
        Cargando modelo 3D...
      </div>
    </Html>
  );
}

export default function SplineClothingModel() {
  const { color } = useClothingStore();

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        
        <Suspense fallback={<LoadingFallback />}>
          <ClothingModel color={color || '#ffffff'} />
          <Environment preset="studio" />
        </Suspense>
        
        <OrbitControls 
          enablePan
          enableZoom
          enableRotate
          minDistance={2}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/models/hoodie_copy.glb');
