export interface HeroStat {
  id: string;
  value: string;
  suffix?: string;
  label: string;
  icon: 'graduation' | 'projects' | 'stacks';
}

/**
 * Editable Hero Metrics & Placeholders
 * Replace '[X]' and '[Y]' with exact numbers whenever ready.
 */
export const HERO_METRICS = {
  graduatingYear: '2027',
  projectsBuilt: '[X]',
  techStacks: '[Y]',
} as const;

export const SITE_CONFIG = {
  brandLeft: 'Don',
  brandRight: 'Johns',
  topBarLabel: 'PORTFOLIO',
  availabilityText: 'OPEN TO INTERNSHIPS',
  resumeUrl: '/resume/Don_Johns_resume.pdf',
  portraitUrl: '/images/don-cutout.png',
  portraitAlt: 'Don Johns — Full Stack Developer portrait',
  email: 'donjohns876@gmail.com',
  phone: '+91 8891554693',
  location: 'Kerala, India',
  githubUrl: 'https://github.com/don8891',
  linkedinUrl: 'https://www.linkedin.com/in/donjohns123',
  copyright: '© 2026 Don Johns. All rights reserved.',
} as const;

export const HERO_CONTENT = {
  firstName: 'DON',
  lastName: 'JOHNS',
  fullName: 'DON JOHNS',
  leftHeading: 'FULL STACK / DATA',
  leftSublines: [
    'FULL STACK DEVELOPMENT',
    'DATA ANALYTICS',
    'WEB APPLICATIONS',
  ],
  quote:
    'I BUILD SECURE, EFFICIENT AND SCALABLE APPLICATIONS THAT TURN DATA INTO DECISIONS.',
  signature: 'Don Johns',
  rightTitleLine1: 'B.TECH CSE STUDENT /',
  rightTitleLine2: 'FULL STACK DEVELOPER',
  rightBio:
    'Engineering student at Amal Jyothi College of Engineering crafting reliable full-stack applications and uncovering insights with Python and data analytics.',
  badgeText: 'BUILDING • SCALING • SHIPPING • ',
  primaryCta: 'View My Work',
  secondaryCta: 'Download Resume',
  stats: [
    {
      id: 'graduating',
      value: HERO_METRICS.graduatingYear,
      label: 'GRADUATING',
      icon: 'graduation',
    },
    {
      id: 'projects',
      value: HERO_METRICS.projectsBuilt,
      suffix: '+',
      label: 'PROJECTS BUILT',
      icon: 'projects',
    },
    {
      id: 'stacks',
      value: HERO_METRICS.techStacks,
      label: 'TECH STACKS',
      icon: 'stacks',
    },
  ] as HeroStat[],
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;
