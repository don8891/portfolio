import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RedOrbProps {
  reducedMotion?: boolean;
  isMobile?: boolean;
}

export const RedOrb: React.FC<RedOrbProps> = ({
  reducedMotion = false,
  isMobile = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.LineSegments>(null);
  const nodesRef = useRef<THREE.Points>(null);

  const orbRadius = isMobile ? 5.5 : 8.5;

  const { icosaGeo, wireframeGeo } = useMemo(() => {
    const icosa = new THREE.IcosahedronGeometry(orbRadius * 1.18, 1);
    const wire = new THREE.WireframeGeometry(icosa);
    return { icosaGeo: icosa, wireframeGeo: wire };
  }, [orbRadius]);

  useEffect(() => {
    return () => {
      icosaGeo.dispose();
      wireframeGeo.dispose();
    };
  }, [icosaGeo, wireframeGeo]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!reducedMotion) {
      if (sphereRef.current) {
        sphereRef.current.rotation.y += delta * 0.15;
        sphereRef.current.rotation.x += delta * 0.08;
      }
      if (shellRef.current) {
        shellRef.current.rotation.y -= delta * 0.12;
        shellRef.current.rotation.z += delta * 0.06;
      }
      if (nodesRef.current) {
        nodesRef.current.rotation.y += delta * 0.2;
      }

      // Mouse Parallax reaction
      const targetX = state.pointer.x * 2.5;
      const targetY = state.pointer.y * 2.0;
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.05;

      // Gentle floating breathing
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.4;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -2]}>
      {/* Central Core Glossy Red Orb */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[orbRadius, isMobile ? 28 : 56, isMobile ? 28 : 56]} />
        {isMobile ? (
          <meshStandardMaterial
            color="#C8201F"
            emissive="#520908"
            emissiveIntensity={0.65}
            roughness={0.22}
            metalness={0.25}
          />
        ) : (
          <meshPhysicalMaterial
            color="#C8201F"
            emissive="#520908"
            emissiveIntensity={0.65}
            roughness={0.18}
            metalness={0.25}
            clearcoat={1.0}
            clearcoatRoughness={0.12}
            reflectivity={0.95}
          />
        )}
      </mesh>

      {/* Faint Outer Neural Network Wireframe Cage */}
      <lineSegments ref={shellRef} geometry={wireframeGeo}>
        <lineBasicMaterial
          color="#E0302B"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Floating Neural Shell Node Vertices */}
      <points ref={nodesRef} geometry={icosaGeo}>
        <pointsMaterial
          color="#EDE4D3"
          size={isMobile ? 0.35 : 0.45}
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
