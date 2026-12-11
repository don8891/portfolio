import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { damping: 24, stiffness: 260, mass: 0.4 });
  const ringY = useSpring(mouseY, { damping: 24, stiffness: 260, mass: 0.4 });

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updatePointerType = () => setIsDesktopPointer(finePointerQuery.matches);
    updatePointerType();
    finePointerQuery.addEventListener('change', updatePointerType);
    return () => finePointerQuery.removeEventListener('change', updatePointerType);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, input, textarea, [role="button"]'
      );
      setIsInteractive(Boolean(target));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isDesktopPointer, prefersReducedMotion, isVisible, mouseX, mouseY]);

  if (!isDesktopPointer || prefersReducedMotion || !isVisible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="custom-cursor-element pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Crisp central red dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#C8141E] shadow-[0_0_10px_rgba(200,20,30,0.85)]"
      />
      {/* Trailing outer ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isInteractive ? 1.55 : 1,
          borderColor: isInteractive ? 'rgba(224, 27, 39, 0.9)' : 'rgba(200, 20, 30, 0.5)',
          backgroundColor: isInteractive ? 'rgba(200, 20, 30, 0.1)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border"
      />
    </div>
  );
};
