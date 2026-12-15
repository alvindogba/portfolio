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
        space: ['var(--font-space)', 'sans-serif'],
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono:  ['var(--font-mono)', 'monospace'],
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
