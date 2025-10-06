'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { useClothingStore } from '@/store/clothingStore';

export default function ClothingModel() {
  const meshRef = useRef<Mesh>(null);
  const { color, texture, rotation } = useClothingStore();

  // Rotación automática (opcional)
  useFrame((state, delta) => {
    if (meshRef.current && rotation) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group>
      {/* Modelo de camiseta simple (placeholder) */}
      <mesh ref={meshRef} castShadow receiveShadow position={[0, 0, 0]}>
        {/* Cuerpo de la camiseta */}
        <boxGeometry args={[2, 2.5, 0.5]} />
        <meshStandardMaterial
          color={color}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
      
      {/* Mangas */}
      <mesh castShadow receiveShadow position={[-1.3, 0.5, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 1.5, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
      <mesh castShadow receiveShadow position={[1.3, 0.5, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 1.5, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}
