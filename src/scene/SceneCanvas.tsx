import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { RedOrb } from './RedOrb';
import { CameraRig } from './CameraRig';

interface SceneCanvasProps {
  reducedMotion?: boolean;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({ reducedMotion = false }) => {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [dpr, setDpr] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 1.5
  );
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('resize', checkMobile);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none h-screen w-screen overflow-hidden bg-warm-black"
    >
      <Canvas
        camera={{ position: [0, 0, 24], fov: 50, near: 0.1, far: 1000 }}
        dpr={dpr}
        frameloop={isTabVisible ? 'always' : 'never'}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          alpha: true,
          stencil: false,
        }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr(isMobile ? 1.25 : 1.5)}
        />
        <Suspense fallback={null}>
          {/* Ambient Warm Fill */}
          <ambientLight color="#180D0A" intensity={1.8} />

          {/* Primary Key White Light */}
          <directionalLight position={[15, 20, 25]} color="#FFF8F0" intensity={2.8} />

          {/* Strong Crimson Rim Light on Red Orb */}
          <directionalLight position={[-20, 10, -10]} color="#E0302B" intensity={5.0} />

          {/* Counter Warm Fill */}
          <pointLight position={[0, -15, 15]} color="#C8201F" intensity={1.5} distance={50} />

          {/* Centerpiece 3D Red Orb with Neural Shell */}
          <RedOrb reducedMotion={reducedMotion} isMobile={isMobile} />

          {/* Camera Rig tied to Lenis scroll */}
          <CameraRig reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
};
