/*
 * Fluid type helper. Returns clamp(min, intercept + slope·vw, max) so a size
 * grows linearly from `minPx` at FLUID_MIN_VW to `maxPx` at FLUID_MAX_VW and
 * is held at those bounds outside that range. The preferred value keeps a rem
 * term, so it still responds to the user's browser font-size and to zoom
 * (a bare vw value would shrink as zoom narrows the viewport).
 */
const ROOT_PX = 16;
const FLUID_MIN_VW = 375;  // small mobile
const FLUID_MAX_VW = 1280; // just past the 1120px content column

const round = (n) => Number(n.toFixed(4));

const fluid = (minPx, maxPx) => {
  const slope = (maxPx - minPx) / (FLUID_MAX_VW - FLUID_MIN_VW);
  const interceptRem = round((minPx - slope * FLUID_MIN_VW) / ROOT_PX);
  const slopeVw = round(slope * 100);
  return `clamp(${round(minPx / ROOT_PX)}rem, ${interceptRem}rem + ${slopeVw}vw, ${round(maxPx / ROOT_PX)}rem)`;
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'ink-base':    'var(--ink-base)',
        'tone-raised': 'var(--tone-raised)',
        'ink-raised':  'var(--ink-raised)',
        'ink-line':    'var(--ink-line)',
        paper:         'var(--paper)',
        'paper-dim':   'var(--paper-dim)',
        'paper-faint': 'var(--paper-faint)',
        accent:        'var(--accent)',
      },
      fontFamily: {
        // Public Sans everywhere: headings, body and labels. Weight, size and
        // colour carry the hierarchy instead of switching typefaces.
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', '"Segoe UI"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      /*
       * Fluid type scale (see `fluid` above): sizes in px at 375px → 1280px.
       * Line-heights loosen for body text and tighten for display headings;
       * any `leading-*` utility placed alongside still overrides them.
       */
      fontSize: {
        'fluid-xs':   [fluid(12, 14), { lineHeight: '1.5' }],
        'fluid-sm':   [fluid(14, 16), { lineHeight: '1.55' }],
        'fluid-base': [fluid(16, 18), { lineHeight: '1.65' }],
        'fluid-lg':   [fluid(18, 22), { lineHeight: '1.6' }],
        'fluid-xl':   [fluid(20, 28), { lineHeight: '1.35' }],
        'fluid-2xl':  [fluid(24, 36), { lineHeight: '1.2' }],
        'fluid-3xl':  [fluid(30, 48), { lineHeight: '1.1' }],
        'fluid-4xl':  [fluid(36, 64), { lineHeight: '1.05' }],
        'fluid-5xl':  [fluid(40, 80), { lineHeight: '1' }],
      },
      maxWidth: {
        site: '1120px',
      },
      transitionTimingFunction: {
        site: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
