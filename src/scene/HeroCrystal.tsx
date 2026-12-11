import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroCrystalProps {
  reducedMotion?: boolean;
  isMobile?: boolean;
}

export const HeroCrystal: React.FC<HeroCrystalProps> = ({
  reducedMotion = false,
  isMobile = false,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.LineSegments>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (!reducedMotion) {
      // Rotation & gentle float
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.35;

      const t = state.clock.getElapsedTime();
      meshRef.current.position.y = Math.sin(t * 1.2) * 0.8;

      // Mouse Parallax reaction
      const targetRotX = state.pointer.y * 0.5;
      const targetRotY = state.pointer.x * 0.5;
      meshRef.current.rotation.x += (targetRotX - meshRef.current.rotation.x) * 0.04;
      meshRef.current.rotation.y += (targetRotY - meshRef.current.rotation.y) * 0.04;
    }

    if (wireframeRef.current && meshRef.current) {
      wireframeRef.current.position.copy(meshRef.current.position);
      wireframeRef.current.rotation.copy(meshRef.current.rotation);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Centerpiece Crystal Mesh */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[isMobile ? 3.2 : 4.5, 0]} />
        <meshPhysicalMaterial
          color="#0d0d18"
          emissive="#FF3B30"
          emissiveIntensity={0.35}
          roughness={0.12}
          metalness={0.88}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
          transparent={true}
          opacity={0.88}
        />
      </mesh>

      {/* Outer Geometric Wireframe Cage */}
      <lineSegments ref={wireframeRef}>
        <wireframeGeometry args={[new THREE.IcosahedronGeometry(isMobile ? 3.4 : 4.8, 0)]} />
        <lineBasicMaterial color="#FF9500" transparent opacity={0.4} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
};
