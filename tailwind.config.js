/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0B0B0C',
        surface: '#141416',
        'warm-black': '#0B0B0C',
        'surface-warm': '#141416',
        'surface-card': '#141416',
        cream: {
          DEFAULT: '#EDE3D3',
          light: '#F6EFE3',
          muted: '#C4B9A7',
        },
        red: {
          DEFAULT: '#C8141E',
          hover: '#E01B27',
          deep: '#9E0F17',
          bright: '#E01B27',
          light: '#FF4D57',
          glow: 'rgba(200, 20, 30, 0.45)',
        },
        muted: '#8A8A8F',
        hairline: 'rgba(237, 227, 211, 0.12)',
      },
      fontFamily: {
        display: ['Anton', 'Bebas Neue', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        signature: ['Allura', 'cursive'],
      },
      letterSpacing: {
        editorial: '0.24em',
        'widest-caps': '0.18em',
      },
      boxShadow: {
        'red-rim': '0 0 40px -8px rgba(200, 20, 30, 0.5)',
        'red-circle': '0 0 90px rgba(200, 20, 30, 0.28)',
        'card-editorial': '0 20px 40px -15px rgba(0, 0, 0, 0.75)',
      },
    },
  },
  plugins: [],
};
