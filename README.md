# Don Johns — AI-Integrated Software Developer Portfolio

[![Build & Deploy](https://img.shields.io/badge/Vercel-Production%20Ready-brightgreen.svg)](https://portfolio-iota-beryl-cbh46qy4od.vercel.app/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r160-orange.svg)](https://threejs.org/)
[![React](https://img.shields.io/badge/React-18.3-cyan.svg)](https://react.dev/)

> Editorial 3D interactive portfolio for **Don Johns** — AI-Integrated Software Developer. Built with React, TypeScript, Three.js (`@react-three/fiber`), GSAP, Lenis smooth scrolling, and a Vercel serverless AI assistant (`/api/chat`).

🔗 **Live Deployment:** [https://portfolio-iota-beryl-cbh46qy4od.vercel.app/](https://portfolio-iota-beryl-cbh46qy4od.vercel.app/)

---

## 🛠️ Architecture & Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework & Runtime** | [React 18.3](https://react.dev/) + [Vite 5](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **3D & WebGL Engine** | [Three.js](https://threejs.org/) + [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) + [@react-three/drei](https://github.com/pmndrs/drei) |
| **Smooth Motion** | [Lenis](https://lenis.darkroom.engineering/) + [GSAP 3](https://greensock.com/gsap/) |
| **Styling & Tokens** | [Tailwind CSS 3](https://tailwindcss.com/) with editorial tokens (`#0B0807`, `#EDE4D3`, `#C8201F`, `#9A8F84`) |
| **Typography** | `Anton` (Display), `Playfair Display` (Serif), `Inter` (Body), `JetBrains Mono` (Metadata), `Mrs Saint Delafield` (Signature) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **AI Assistant** | Floating `AskAI` drawer backed by Vercel serverless `api/chat.ts` (Anthropic Claude API) |
| **Form Backend** | Direct integration to Google Forms backend |
| **Hosting** | [Vercel](https://vercel.com/) |

---

## 📂 Project Structure

```bash
portfolio/
├── api/
│   └── chat.ts              # Vercel serverless endpoint for AskAI (Claude API + fallback)
├── legacy/                  # Preserved previous static site files
├── public/
│   ├── images/
│   │   ├── don-cutout.png   # Hero foreground portrait cut-out
│   │   ├── profile.jpg      # Profile photograph
│   │   └── study-flow.png   # Project preview image
│   ├── resume/
│   │   └── Don_Johns_resume.pdf # Downloadable resume
│   ├── favicon.svg          # Editorial DJ monogram icon
│   ├── og-image.png         # 1200x630 OpenGraph card
│   └── robots.txt
├── src/
│   ├── components/          # Reusable UI primitives
│   │   ├── AskAI.tsx        # Floating AI assistant chat drawer
│   │   ├── CustomCursor.tsx # Red dot + follower ring cursor with contextual labels
│   │   ├── Navbar.tsx       # Editorial top bar & mobile drawer
│   │   ├── NoiseOverlay.tsx # Subtle film-grain SVG noise overlay
│   │   ├── Preloader.tsx    # Expanding red circle editorial preloader
│   │   ├── ProjectModal.tsx # Project specification modal
│   │   ├── RotatingBadge.tsx# Circular rotating SVG badge
│   │   └── SuccessModal.tsx # Contact form confirmation modal
│   ├── data/
│   │   └── content.ts       # Single source of truth for all personal content
│   ├── hooks/
│   │   ├── useLenis.ts      # Smooth scroll sync with GSAP ScrollTrigger
│   │   ├── useMousePosition.ts
│   │   └── useReducedMotion.ts
│   ├── scene/               # Fixed full-screen Three.js WebGL canvas
│   │   ├── CameraRig.tsx    # Scroll-driven camera choreography
│   │   ├── RedOrb.tsx       # Glossy 3D red orb with neural wireframe shell
│   │   └── SceneCanvas.tsx  # Canvas setup with PerformanceMonitor & tab visibility pause
│   ├── sections/            # Editorial DOM sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html               # Semantic HTML shell, SEO metadata, JSON-LD Person schema
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## ✏️ How to Update Personal Content

All personal content (bio, social links, skills, experience, education, projects, contact details, and AI assistant prompt) lives in a single typed file:

👉 **[`src/data/content.ts`](src/data/content.ts)**

1. Open `src/data/content.ts`.
2. Update `PERSONAL_CONTENT.projects`, `PERSONAL_CONTENT.skills`, `PERSONAL_CONTENT.experience`, or `PERSONAL_CONTENT.aiChat`.
3. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` to verify.

---

## 🤖 AI Assistant Setup (`ANTHROPIC_API_KEY`)

The floating **Ask my AI** chat drawer posts to `/api/chat` (`api/chat.ts`):
- Set `ANTHROPIC_API_KEY` in your **Vercel Project Settings → Environment Variables** (never expose it in client-side `VITE_*` variables).
- When `ANTHROPIC_API_KEY` is not set (such as local static preview), `/api/chat` and `AskAI` gracefully return a concise summary of Don Johns' background.

---

## 🚀 Local Development

```bash
npm install
npm run dev
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```
