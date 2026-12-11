import React from 'react';
import { PERSONAL_CONTENT } from '../data/content';
import { ArrowUp, Github, Linkedin, Heart, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full border-t border-hairline/60 bg-surface-warm/90 py-12 px-4 sm:px-6 lg:px-8 z-10 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand & Monogram */}
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red text-xs font-mono font-black text-white shadow-red-rim">
            DJ
          </span>
          <div>
            <h3 className="text-sm font-display font-bold text-cream tracking-wide">{PERSONAL_CONTENT.name}</h3>
            <p className="text-xs text-muted font-mono">Computer Science Undergraduate // AI & Full-Stack</p>
          </div>
        </div>

        {/* Center: Attribution */}
        <div className="flex items-center gap-1.5 text-xs text-muted font-mono">
          <span>Architected with</span>
          <Heart className="h-3.5 w-3.5 text-red fill-red" />
          <span>using React, TypeScript & Tailwind CSS</span>
        </div>

        {/* Right: Socials & Back to Top */}
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_CONTENT.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-cream transition-colors"
            aria-label="Portfolio Website"
          >
            <Globe className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_CONTENT.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-cream transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_CONTENT.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-cream transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 rounded-full border border-hairline/60 bg-surface-card px-3 py-1.5 text-xs font-mono text-cream/80 hover:border-red hover:text-cream transition-colors"
            aria-label="Back to Top"
          >
            <ArrowUp className="h-3.5 w-3.5 text-red" />
            <span>Top</span>
          </button>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-6 pt-6 border-t border-hairline/60 text-center text-xs text-cream/70 font-mono">
        © {new Date().getFullYear()} Don Johns. All rights reserved.
      </div>
    </footer>
  );
};
