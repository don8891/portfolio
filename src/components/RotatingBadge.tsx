import React from 'react';
import { HERO_CONTENT } from '../data/constants';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface RotatingBadgeProps {
  className?: string;
}

export const RotatingBadge: React.FC<RotatingBadgeProps> = ({ className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`group relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-[#0B0B0C]/85 border border-[#EDE3D3]/15 backdrop-blur-sm shadow-[0_12px_32px_rgba(0,0,0,0.75)] select-none ${className}`}
      aria-hidden="true"
    >
      {/* Rotating circular text ring */}
      <svg
        className={`h-full w-full p-1 ${prefersReducedMotion ? '' : 'animate-badge-spin'}`}
        viewBox="0 0 120 120"
      >
        <defs>
          <path
            id="heroBadgeCircle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="text-[10.2px] font-mono tracking-[0.23em] uppercase fill-[#EDE3D3]/85">
          <textPath href="#heroBadgeCircle" startOffset="0%">
            {HERO_CONTENT.badgeText}
          </textPath>
        </text>
      </svg>

      {/* Center 4-point red star */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 sm:h-5 sm:w-5 text-[#C8141E] fill-[#C8141E] transition-transform duration-300 group-hover:scale-125 drop-shadow-[0_0_8px_rgba(200,20,30,0.65)]"
        >
          <path d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z" />
        </svg>
      </div>
    </div>
  );
};
