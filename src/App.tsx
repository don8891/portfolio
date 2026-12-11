import React from 'react';
import { useLenis } from './hooks/useLenis';
import { NoiseOverlay } from './components/NoiseOverlay';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';

export const App: React.FC = () => {
  useLenis();

  return (
    <div className="relative min-h-screen w-full bg-[#0B0B0C] text-[#EDE3D3] overflow-x-hidden selection:bg-[#C8141E] selection:text-[#EDE3D3]">
      {/* Desktop Custom Red Dot + Trailing Ring Cursor */}
      <CustomCursor />

      {/* Subtle Film-Grain Noise Overlay */}
      <NoiseOverlay />

      {/* Sticky Transparent-to-Blurred Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
