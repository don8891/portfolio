import React from 'react';

export const SceneLights: React.FC = () => {
  return (
    <>
      {/* Ambient Cosmic Fill */}
      <ambientLight color="#080814" intensity={1.5} />

      {/* Key Crimson Rim Light */}
      <directionalLight
        position={[20, 25, 20]}
        color="#FF3B30"
        intensity={3.2}
      />

      {/* Counter Gold Accent Light */}
      <directionalLight
        position={[-20, -15, -15]}
        color="#FF9500"
        intensity={2.4}
      />

      {/* Soft Center Point Light */}
      <pointLight
        position={[0, 0, 10]}
        color="#FFFFFF"
        intensity={1.2}
        distance={60}
      />
    </>
  );
};
