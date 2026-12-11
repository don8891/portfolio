import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  reducedMotion?: boolean;
}

export const CameraRig: React.FC<CameraRigProps> = ({ reducedMotion = false }) => {
  const { camera } = useThree();
  const scrollRef = useRef(0);
  const targetPos = useRef(new THREE.Vector3(0, 0, 24));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        scrollRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) {
      camera.position.set(0, 0, 24);
      camera.lookAt(0, 0, 0);
      return;
    }

    const scroll = scrollRef.current;
    const pointer = state.pointer;

    if (scroll < 0.2) {
      // Hero: centered, mouse parallax
      targetPos.current.set(
        pointer.x * 1.5,
        pointer.y * 1.2,
        24
      );
      targetLook.current.set(0, 0, 0);
    } else if (scroll < 0.45) {
      // About: orb drifts toward top-right
      const t = (scroll - 0.2) / 0.25;
      targetPos.current.set(
        -8 * t + pointer.x * 1.2,
        4 * t + pointer.y * 1.0,
        24 + t * 4
      );
      targetLook.current.set(4 * t, 0, 0);
    } else if (scroll < 0.75) {
      // Skills & Projects: wide pull-back
      const t = (scroll - 0.45) / 0.3;
      targetPos.current.set(
        -8 * (1 - t) + pointer.x * 1.5,
        -2 * t + pointer.y * 1.0,
        28 + t * 4
      );
      targetLook.current.set(0, 0, 0);
    } else {
      // Contact: warm focal convergence
      const t = (scroll - 0.75) / 0.25;
      targetPos.current.set(
        pointer.x * 1.2,
        -t * 2 + pointer.y * 0.8,
        32 - t * 8
      );
      targetLook.current.set(0, 0, 0);
    }

    camera.position.lerp(targetPos.current, delta * 3.5);
    camera.lookAt(targetLook.current);
  });

  return null;
};
