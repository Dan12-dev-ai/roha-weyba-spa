import type { Config } from 'tailwindcss';

/**
 * Roha design tokens.
 * Every value mirrors a CSS custom property in src/styles/tokens.css so the
 * Tailwind utilities and raw CSS stay in lockstep.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#0C211B',
          950: '#071511',
          900: '#0C211B',
          800: '#123027',
          700: '#1A4034',
          600: '#275445',
        },
        stone: {
          DEFAULT: '#D6C7B2',
          light: '#E9DFCF',
          dark: '#A9967C',
        },
        gold: {
          DEFAULT: '#C9A66B',
          light: '#E3C894',
          deep: '#9A7A46',
        },
        ivory: {
          DEFAULT: '#F4EFE5',
          soft: '#FBF8F2',
          deep: '#E8E0D2',
        },
        charcoal: '#121917',
        mist: '#A8B9B6',
        tide: '#6F8C8A',
      },
      fontFamily: {
        serif: ['"Noto Serif Ethiopic"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Noto Sans Ethiopic"', 'Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.28em',
        wide2: '0.18em',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
        liquid: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
} satisfies Config;
