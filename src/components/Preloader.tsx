import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onLoaded?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onLoaded }) => {
  const [isExpanding, setIsExpanding] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsExpanding(true);
      const t = setTimeout(() => {
        setIsFinished(true);
        if (onLoaded) onLoaded();
      }, 150);
      return () => clearTimeout(t);
    });

    return () => cancelAnimationFrame(raf);
  }, [onLoaded]);

  if (isFinished) return null;

  return (
    <div
      role="progressbar"
      aria-label="Portfolio loading progress"
      aria-valuenow={100}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-warm-black transition-opacity duration-200 pointer-events-none ${
        isExpanding ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Expanding Red Circle */}
        <div
          className={`flex h-28 w-28 sm:h-36 sm:w-36 items-center justify-center rounded-full bg-red shadow-[0_0_50px_rgba(200,32,31,0.5)] transition-[transform,opacity] duration-300 ease-out will-change-transform ${
            isExpanding ? 'scale-[10] opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          <span className="font-display text-3xl sm:text-4xl font-black text-cream tracking-tight">
            DJ
          </span>
        </div>
      </div>
    </div>
  );
};
