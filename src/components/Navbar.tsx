import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/constants';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0C]/80 backdrop-blur-md border-b border-[#EDE3D3]/10 py-3'
            : 'bg-transparent border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo left: DonJohns */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home', 'home')}
            className="group flex items-baseline font-display text-xl sm:text-2xl tracking-wide text-[#EDE3D3] focus-visible:outline-none"
          >
            <span>{SITE_CONFIG.brandLeft}</span>
            <span className="text-[#C8141E] transition-colors group-hover:text-[#E01B27]">
              {SITE_CONFIG.brandRight}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className={`relative text-[11px] font-mono uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#EDE3D3]'
                      : 'text-[#8A8A8F] hover:text-[#EDE3D3]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveDot"
                      className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#C8141E]"
                      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Resume quick link on desktop + Mobile hamburger */}
          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#EDE3D3]/85 hover:text-[#C8141E] transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C8141E]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#EDE3D3]/15 bg-[#141416]/70 text-[#EDE3D3] hover:border-[#C8141E] transition-colors"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 md:hidden flex flex-col justify-between bg-[#0B0B0C]/98 backdrop-blur-xl px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home', 'home')}
                className="font-display text-2xl tracking-wide text-[#EDE3D3]"
              >
                {SITE_CONFIG.brandLeft}
                <span className="text-[#C8141E]">{SITE_CONFIG.brandRight}</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#EDE3D3]/20 text-[#EDE3D3] hover:border-[#C8141E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: prefersReducedMotion ? 0 : idx * 0.05 }}
                    className={`flex items-baseline gap-4 font-display text-4xl uppercase tracking-wide transition-colors ${
                      isActive ? 'text-[#C8141E]' : 'text-[#EDE3D3] hover:text-[#C8141E]'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#8A8A8F]">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="flex items-center justify-between border-t border-[#EDE3D3]/10 pt-5">
              <div className="flex items-center gap-4">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-[#8A8A8F] hover:text-[#EDE3D3] transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-[#8A8A8F] hover:text-[#EDE3D3] transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#C8141E] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#EDE3D3]"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
