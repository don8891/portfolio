import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BackgroundGalaxyProps {
  reducedMotion?: boolean;
}

export const BackgroundGalaxy: React.FC<BackgroundGalaxyProps> = ({ reducedMotion = false }) => {
  const starsRef = useRef<THREE.Points>(null);
  const nebulaRef = useRef<THREE.Points>(null);

  // Star Field
  const [starGeometry, starMaterial] = useMemo(() => {
    const starCount = 2800;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 450;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 450;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 450;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.45,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
    });

    return [geo, mat];
  }, []);

  // Cosmic Nebula Cloud (Crimson / Rose / Gold)
  const [nebulaGeometry, nebulaMaterial] = useMemo(() => {
    const nebulaCount = 650;
    const positions = new Float32Array(nebulaCount * 3);
    const colors = new Float32Array(nebulaCount * 3);

    const crimson = new THREE.Color('#FF3B30');
    const gold = new THREE.Color('#FF9500');
    const deepRose = new THREE.Color('#2B0C16');

    for (let i = 0; i < nebulaCount; i++) {
      const r = 60 + Math.random() * 90;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.45;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mix = Math.random();
      const col = mix > 0.5 ? crimson.clone().lerp(gold, Math.random() * 0.45) : deepRose.clone().lerp(crimson, Math.random() * 0.5);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.22,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return [geo, mat];
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.015;
      starsRef.current.rotation.x += delta * 0.008;
    }
    if (nebulaRef.current) {
      nebulaRef.current.rotation.y -= delta * 0.01;
      nebulaRef.current.rotation.z += delta * 0.006;
    }
  });

  return (
    <group>
      <primitive object={new THREE.Points(starGeometry, starMaterial)} ref={starsRef} />
      <primitive object={new THREE.Points(nebulaGeometry, nebulaMaterial)} ref={nebulaRef} />
    </group>
  );
};
