import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { GraduationCap, FolderGit2, Layers, Download, ArrowDownRight } from 'lucide-react';
import { HERO_CONTENT, HeroStat, SITE_CONFIG } from '../data/constants';
import { RotatingBadge } from '../components/RotatingBadge';
import { MagneticButton } from '../components/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface StatIconProps {
  type: HeroStat['icon'];
}

const StatIcon: React.FC<StatIconProps> = ({ type }) => {
  const iconClass = 'h-3.5 w-3.5 text-[#C8141E] shrink-0';
  if (type === 'graduation') return <GraduationCap className={iconClass} strokeWidth={1.75} />;
  if (type === 'projects') return <FolderGit2 className={iconClass} strokeWidth={1.75} />;
  return <Layers className={iconClass} strokeWidth={1.75} />;
};

interface CountUpValueProps {
  rawValue: string;
  suffix?: string;
  delayMs?: number;
}

const CountUpValue: React.FC<CountUpValueProps> = ({ rawValue, suffix = '', delayMs = 950 }) => {
  const prefersReducedMotion = useReducedMotion();
  const isNumeric = /^\d+$/.test(rawValue.trim());
  const targetNum = isNumeric ? parseInt(rawValue, 10) : 0;
  const startNum = isNumeric && targetNum >= 1000 ? targetNum - 40 : 0;
  const [display, setDisplay] = useState<string>(
    prefersReducedMotion || !isNumeric ? `${rawValue}${suffix}` : `${startNum}${suffix}`
  );

  useEffect(() => {
    if (prefersReducedMotion || !isNumeric) {
      setDisplay(`${rawValue}${suffix}`);
      return;
    }

    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const duration = 900;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startNum + (targetNum - startNum) * eased);
        setDisplay(`${current}${suffix}`);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [rawValue, suffix, delayMs, isNumeric, targetNum, startNum, prefersReducedMotion]);

  return <span>{display}</span>;
};

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const nameScrollY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -48]);
  const circleScrollY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -24]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 22]);

  // Mouse parallax (desktop fine pointer only)
  const mouseNormX = useMotionValue(0);
  const mouseNormY = useMotionValue(0);
  const smoothX = useSpring(mouseNormX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseNormY, { stiffness: 120, damping: 24, mass: 0.5 });

  const nameMouseX = useTransform(smoothX, [-1, 1], prefersReducedMotion ? [0, 0] : [-6, 6]);
  const nameMouseY = useTransform(smoothY, [-1, 1], prefersReducedMotion ? [0, 0] : [-4, 4]);
  const circleMouseX = useTransform(smoothX, [-1, 1], prefersReducedMotion ? [0, 0] : [-12, 12]);
  const circleMouseY = useTransform(smoothY, [-1, 1], prefersReducedMotion ? [0, 0] : [-10, 10]);
  const portraitMouseX = useTransform(smoothX, [-1, 1], prefersReducedMotion ? [0, 0] : [14, -14]);
  const portraitMouseY = useTransform(smoothY, [-1, 1], prefersReducedMotion ? [0, 0] : [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseNormX.set(nx);
    mouseNormY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseNormX.set(0);
    mouseNormY.set(0);
  };

  const handleScrollToProjects = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  // Split display name into characters for staggered rise animation
  const nameTokens = HERO_CONTENT.fullName.split('');
  let letterIndex = 0;

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full bg-[#0B0B0C] overflow-hidden flex flex-col pt-16 sm:pt-20 select-none"
    >
      {/* Vignette & subtle warm crimson ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 53% 48%, rgba(200, 20, 30, 0.14) 0%, rgba(158, 15, 23, 0.05) 38%, transparent 65%),
            radial-gradient(ellipse at center, transparent 48%, rgba(0, 0, 0, 0.72) 100%)
          `,
        }}
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col">
        {/* TOP EDITORIAL MICRO-BAR */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.75 }}
          className="relative z-40 flex items-center justify-between pt-1 pb-2 sm:pb-3 border-b border-[#EDE3D3]/10"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-7 sm:w-12 bg-[#EDE3D3]/40" aria-hidden="true" />
            <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#EDE3D3]/75">
              {SITE_CONFIG.topBarLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8141E] opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8141E]" />
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#EDE3D3]/85">
              {SITE_CONFIG.availabilityText}
            </span>
          </div>
        </motion.div>

        {/* ============================================================
            DESKTOP & TABLET HERO STAGE (md and up)
            - On xl (>=1280px): left column bottom-left, right column completely right of portrait
            - On md/lg (768px–1279px): visual portrait stage on top, content stacked cleanly below
           ============================================================ */}
        <div className="hidden md:flex flex-col flex-1">
          <div className="relative flex-1 min-h-[520px] lg:min-h-[560px] xl:min-h-[650px] flex flex-col overflow-hidden">
            {/* LAYER 1 (z-10): Solid Crimson Circle directly behind Don's head */}
            <div className="pointer-events-none absolute left-[54%] top-[47%] -translate-x-1/2 -translate-y-1/2 z-10">
              <motion.div
                style={{
                  y: circleScrollY,
                  x: circleMouseX,
                  translateY: circleMouseY,
                }}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 0.65, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-[330px] h-[330px] lg:w-[440px] lg:h-[440px] xl:w-[490px] xl:h-[490px] rounded-full shadow-[0_0_95px_rgba(200,20,30,0.3)]"
                  style={{
                    background: 'linear-gradient(180deg, #C8141E 0%, #9E0F17 100%)',
                  }}
                />
              </motion.div>
            </div>

            {/* LAYER 2 (z-20): Giant Display Name "DON JOHNS" spanning width, BEHIND portrait */}
            <motion.div
              style={{
                y: nameScrollY,
                x: nameMouseX,
                translateY: nameMouseY,
              }}
              className="relative z-20 w-full flex justify-center pt-2 lg:pt-3 pointer-events-none"
            >
              <h1
                aria-label={HERO_CONTENT.fullName}
                className="font-display uppercase text-[#EDE3D3] leading-[0.88] tracking-[0.01em] whitespace-nowrap text-center drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]"
                style={{ fontSize: 'clamp(5.2rem, 15.6vw, 14.2rem)' }}
              >
                {nameTokens.map((char, idx) => {
                  if (char === ' ') {
                    return (
                      <span key={`space-${idx}`} className="inline-block w-[0.22em]">
                        {' '}
                      </span>
                    );
                  }
                  const currentDelay = 0.3 + letterIndex * 0.045;
                  letterIndex += 1;
                  return (
                    <span key={`char-${idx}`} className="inline-block overflow-hidden align-top">
                      <motion.span
                        className="inline-block"
                        initial={prefersReducedMotion ? false : { y: '108%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.65,
                          delay: prefersReducedMotion ? 0 : currentDelay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {char}
                      </motion.span>
                    </span>
                  );
                })}
              </h1>
            </motion.div>

            {/* LAYER 3 (z-30): Portrait bottom-aligned, slightly right of center, looking left */}
            <div
              data-hero-portrait
              className="pointer-events-none absolute bottom-0 left-[54%] -translate-x-1/2 z-30 w-[360px] lg:w-[460px] xl:w-[510px] h-[74%] lg:h-[78%]"
            >
              <motion.div
                style={{
                  y: portraitScrollY,
                  x: portraitMouseX,
                  translateY: portraitMouseY,
                }}
                className="relative w-full h-full flex items-end justify-center"
              >
                {/* Subtle red rim glow hugging the portrait */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[14%] left-1/2 -translate-x-1/2 w-[78%] h-[78%] rounded-full blur-2xl opacity-55"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(200, 20, 30, 0.36) 0%, rgba(158, 15, 23, 0.12) 55%, transparent 78%)',
                  }}
                />

                <motion.div
                  initial={prefersReducedMotion ? false : { y: 64, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full flex items-end justify-center"
                >
                  <img
                    src={SITE_CONFIG.portraitUrl}
                    alt={SITE_CONFIG.portraitAlt}
                    width={520}
                    height={520}
                    className="relative w-full h-full object-contain object-bottom filter contrast-[1.06] brightness-[0.95] saturate-[0.9] drop-shadow-[0_0_24px_rgba(200,20,30,0.3)]"
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 97%)',
                      maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 97%)',
                    }}
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Bottom ~12% Hero Gradient Dissolve (ensures oval cutout bottom edge never shows) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[13%]"
              style={{
                background:
                  'linear-gradient(to top, #0B0B0C 18%, rgba(11, 11, 12, 0.85) 58%, rgba(11, 11, 12, 0) 100%)',
              }}
            />

            {/* LAYER 4 (z-40): Rotating Circular Badge floating in empty space at upper-right of red circle */}
            <div
              data-hero-badge
              className="pointer-events-none absolute left-[54%] top-[47%] -translate-x-1/2 -translate-y-1/2 w-[330px] h-[330px] lg:w-[440px] lg:h-[440px] xl:w-[490px] xl:h-[490px] z-40"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.95 }}
                className="pointer-events-auto absolute top-[2%] -right-4 lg:top-[3%] lg:-right-2 xl:top-[4%] xl:right-0"
              >
                <RotatingBadge />
              </motion.div>
            </div>

            {/* LAYER 4 (z-40) DESKTOP (>= 1280px): Left & Right Columns beside portrait with >=48px clear gap */}
            <div className="hidden xl:flex relative z-40 mt-auto pb-10 w-full items-end justify-between">
              {/* LEFT COLUMN */}
              <motion.div
                data-hero-left-col
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.85 }}
                className="w-[310px] flex flex-col justify-end space-y-5 pr-2"
              >
                <div>
                  <h2 className="font-display text-3xl text-[#EDE3D3] uppercase tracking-wide leading-none">
                    {HERO_CONTENT.leftHeading}
                  </h2>
                  <ul className="mt-2.5 space-y-1 text-[10px] font-mono tracking-[0.22em] text-[#8A8A8F] uppercase">
                    {HERO_CONTENT.leftSublines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 max-w-[270px]">
                  <span
                    aria-hidden="true"
                    className="block font-serif text-3xl leading-none text-[#C8141E] -mb-1"
                  >
                    “
                  </span>
                  <p className="text-xs font-sans uppercase tracking-[0.1em] text-[#EDE3D3]/90 leading-relaxed">
                    {HERO_CONTENT.quote}
                  </p>
                  <div className="mt-2 font-signature text-4xl text-[#EDE3D3]/85 leading-none">
                    {HERO_CONTENT.signature}
                  </div>
                </div>
              </motion.div>

              {/* RIGHT COLUMN — shrinks smoothly via clamp() so >=48px clear gap from shoulders */}
              <motion.div
                data-hero-right-col
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.95 }}
                className="flex flex-col justify-end space-y-4 shrink-0"
                style={{ width: 'clamp(242px, 19.8vw, 326px)' }}
              >
                <div>
                  <h2
                    className="font-serif font-semibold text-[#EDE3D3] uppercase tracking-[0.05em] leading-snug"
                    style={{ fontSize: 'clamp(0.95rem, 1.25vw, 1.38rem)' }}
                  >
                    <span className="block">{HERO_CONTENT.rightTitleLine1}</span>
                    <span className="block">{HERO_CONTENT.rightTitleLine2}</span>
                  </h2>
                  <p
                    className="mt-2 text-[#8A8A8F] leading-relaxed line-clamp-2"
                    style={{ fontSize: 'clamp(0.7rem, 0.85vw, 0.8125rem)' }}
                  >
                    {HERO_CONTENT.rightBio}
                  </p>
                </div>

                {/* Row of 3 Stat Blocks */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#EDE3D3]/10">
                  {HERO_CONTENT.stats.map((stat, idx) => (
                    <div key={stat.id} className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1">
                        <StatIcon type={stat.icon} />
                        <span
                          className="font-display text-[#EDE3D3] leading-none tracking-wide"
                          style={{ fontSize: 'clamp(1.1rem, 1.45vw, 1.5rem)' }}
                        >
                          <CountUpValue
                            rawValue={stat.value}
                            suffix={stat.suffix}
                            delayMs={900 + idx * 120}
                          />
                        </span>
                      </div>
                      <span className="mt-1 text-[8.5px] font-mono uppercase tracking-[0.12em] text-[#8A8A8F] leading-tight">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Two CTA Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <MagneticButton
                    href="#projects"
                    onClick={handleScrollToProjects}
                    variant="primary"
                    className="!px-4 !py-2.5 !text-[11px]"
                  >
                    <span>{HERO_CONTENT.primaryCta}</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </MagneticButton>

                  <MagneticButton
                    href={SITE_CONFIG.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Don_Johns_resume.pdf"
                    variant="outline"
                    className="!px-4 !py-2.5 !text-[11px]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#C8141E]" />
                    <span>{HERO_CONTENT.secondaryCta}</span>
                  </MagneticButton>
                </div>
              </motion.div>
            </div>
          </div>

          {/* TABLET STACKED CONTENT BELOW PORTRAIT (768px – 1279px) */}
          <div className="xl:hidden relative z-40 grid grid-cols-2 gap-8 pt-6 pb-10 border-t border-[#EDE3D3]/10 items-start">
            {/* Left Content */}
            <motion.div
              data-hero-tablet-left-col
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.8 }}
              className="flex flex-col space-y-4"
            >
              <div>
                <h2 className="font-display text-2xl lg:text-3xl text-[#EDE3D3] uppercase tracking-wide leading-none">
                  {HERO_CONTENT.leftHeading}
                </h2>
                <ul className="mt-2 space-y-1 text-[10px] font-mono tracking-[0.2em] text-[#8A8A8F] uppercase">
                  {HERO_CONTENT.leftSublines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="max-w-[300px]">
                <span
                  aria-hidden="true"
                  className="block font-serif text-3xl leading-none text-[#C8141E] -mb-1"
                >
                  “
                </span>
                <p className="text-xs font-sans uppercase tracking-[0.1em] text-[#EDE3D3]/90 leading-relaxed">
                  {HERO_CONTENT.quote}
                </p>
                <div className="mt-2 font-signature text-3xl text-[#EDE3D3]/85 leading-none">
                  {HERO_CONTENT.signature}
                </div>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              data-hero-tablet-right-col
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.9 }}
              className="flex flex-col space-y-4"
            >
              <div>
                <h2 className="font-serif font-semibold text-lg lg:text-xl text-[#EDE3D3] uppercase tracking-[0.06em] leading-snug">
                  <span className="block">{HERO_CONTENT.rightTitleLine1}</span>
                  <span className="block">{HERO_CONTENT.rightTitleLine2}</span>
                </h2>
                <p className="mt-2 text-xs text-[#8A8A8F] leading-relaxed">
                  {HERO_CONTENT.rightBio}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#EDE3D3]/10">
                {HERO_CONTENT.stats.map((stat, idx) => (
                  <div key={stat.id} className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <StatIcon type={stat.icon} />
                      <span className="font-display text-xl text-[#EDE3D3] leading-none tracking-wide">
                        <CountUpValue
                          rawValue={stat.value}
                          suffix={stat.suffix}
                          delayMs={900 + idx * 120}
                        />
                      </span>
                    </div>
                    <span className="mt-1 text-[9px] font-mono uppercase tracking-[0.14em] text-[#8A8A8F]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton
                  href="#projects"
                  onClick={handleScrollToProjects}
                  variant="primary"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </MagneticButton>

                <MagneticButton
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Don_Johns_resume.pdf"
                  variant="outline"
                >
                  <Download className="h-3.5 w-3.5 text-[#C8141E]" />
                  <span>{HERO_CONTENT.secondaryCta}</span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ============================================================
            MOBILE HERO COMPOSITION (< md)
            Name stacked at top, circle + portrait centered below overlapping
            name, then title, bio, 3 stats in a row, CTAs.
           ============================================================ */}
        <div className="flex md:hidden flex-col items-center text-center pt-3 pb-10 flex-1">
          {/* Giant Stacked Name at Top (z-20) */}
          <h1
            aria-label={HERO_CONTENT.fullName}
            className="relative z-20 font-display uppercase text-[#EDE3D3] leading-[0.86] tracking-[0.01em] text-center"
            style={{ fontSize: 'clamp(4.1rem, 22vw, 6.4rem)' }}
          >
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.25 }}
              >
                {HERO_CONTENT.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.4 }}
              >
                {HERO_CONTENT.lastName}
              </motion.span>
            </span>
          </h1>

          {/* Circle + Portrait overlapping lower part of the name */}
          <div className="relative -mt-10 w-full max-w-[320px] h-[270px] flex items-end justify-center">
            {/* Red Circle */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10">
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.65, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="h-[230px] w-[230px] rounded-full shadow-[0_0_70px_rgba(200,20,30,0.3)]"
                style={{
                  background: 'linear-gradient(180deg, #C8141E 0%, #9E0F17 100%)',
                }}
              />
            </div>

            {/* Portrait */}
            <motion.div
              data-hero-mobile-portrait
              initial={prefersReducedMotion ? false : { y: 48, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative z-30 h-[250px] w-[250px] flex items-end justify-center"
            >
              <img
                src={SITE_CONFIG.portraitUrl}
                alt={SITE_CONFIG.portraitAlt}
                width={420}
                height={420}
                className="h-full w-full object-contain object-bottom filter contrast-[1.06] brightness-[0.95] saturate-[0.9] drop-shadow-[0_0_18px_rgba(200,20,30,0.28)]"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 97%)',
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 97%)',
                }}
              />
            </motion.div>

            {/* Bottom 14% gradient dissolve */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[16%]"
              style={{
                background:
                  'linear-gradient(to top, #0B0B0C 20%, rgba(11, 11, 12, 0.85) 60%, rgba(11, 11, 12, 0) 100%)',
              }}
            />

            {/* Rotating Badge */}
            <div data-hero-mobile-badge className="absolute -right-2 top-2 z-40 scale-[0.74]">
              <RotatingBadge />
            </div>
          </div>

          {/* Mobile Details Stack: Title, Bio, 3 Stats in a row, CTAs */}
          <motion.div
            data-hero-mobile-content
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.7 }}
            className="mt-4 w-full max-w-md space-y-4"
          >
            <div>
              <p className="font-display text-lg uppercase tracking-wider text-[#C8141E]">
                {HERO_CONTENT.leftHeading}
              </p>
              <h2 className="mt-1 font-serif font-semibold text-base uppercase tracking-[0.06em] text-[#EDE3D3]">
                {HERO_CONTENT.rightTitleLine1} {HERO_CONTENT.rightTitleLine2}
              </h2>
            </div>

            <p className="text-xs text-[#8A8A8F] leading-relaxed px-2">
              {HERO_CONTENT.rightBio}
            </p>

            {/* 3 Stats in a single row */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#EDE3D3]/10">
              {HERO_CONTENT.stats.map((stat, idx) => (
                <div key={stat.id} className="flex flex-col items-center">
                  <div className="flex items-center gap-1">
                    <StatIcon type={stat.icon} />
                    <span className="font-display text-lg text-[#EDE3D3] leading-none">
                      <CountUpValue
                        rawValue={stat.value}
                        suffix={stat.suffix}
                        delayMs={800 + idx * 100}
                      />
                    </span>
                  </div>
                  <span className="mt-1 text-[8px] font-mono uppercase tracking-[0.14em] text-[#8A8A8F]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <MagneticButton
                href="#projects"
                onClick={handleScrollToProjects}
                variant="primary"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </MagneticButton>

              <MagneticButton
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Don_Johns_resume.pdf"
                variant="outline"
              >
                <Download className="h-3.5 w-3.5 text-[#C8141E]" />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
