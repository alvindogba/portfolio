---
name: tailwind-framer-motion-migration
description: Full migration from custom CSS to Tailwind CSS (Option A — CSS vars as theme tokens) + Framer Motion for all animations, replacing clamp() with responsive breakpoints across 10 components in the Next.js 14 portfolio.
metadata:
  type: project
---

# Tailwind + Framer Motion Migration Design

## Overview

Migrate the portfolio from a single `globals.css` file (100+ lines of semantic class definitions) to Tailwind CSS utilities across all 10 components. Replace all `clamp()` responsive sizing with Tailwind responsive breakpoints (`sm:`/`md:`/`lg:`). Replace all CSS animations (hero keyframes, scroll-reveal `Reveal.js`) and add a new Curve entrance animation — all via Framer Motion.

**Approach:** Option A — CSS custom properties stay in `:root` as design tokens; `tailwind.config.js` maps them as named theme values (`bg-accent`, `text-paper-dim`, etc.).

---

## 1. Dependencies

Install:
```
tailwindcss  postcss  autoprefixer  framer-motion
```

No other new dependencies.

---

## 2. New Config Files

### `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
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
```

### `postcss.config.js`

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## 3. `globals.css` — Final State (~20 lines)

All semantic class definitions are deleted. File retains only:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --ink-base: #0b0c0e;
  --tone-raised: #111827;
  --ink-raised: #1a2233;
  --ink-line: #232830;
  --paper: #e9ebed;
  --paper-dim: #9aa0a7;
  --paper-faint: #686e76;
  --accent: #6fa192;
  /* --maxw, --pad, --section-y removed — Tailwind handles these now */
  /* --ease kept as reference; Framer Motion uses JS array [0.22,0.61,0.36,1] directly */
}

@layer base {
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    @apply m-0 bg-ink-base text-paper font-inter text-[17px] leading-[1.65] antialiased overflow-x-hidden;
    text-rendering: optimizeLegibility;
  }
  ::selection { background: var(--accent); color: var(--ink-base); }
  a { @apply text-inherit no-underline; }
  img { @apply block max-w-full; }
  h1, h2, h3 { @apply font-space font-bold tracking-[-0.015em] leading-none m-0; }
  :focus-visible { @apply outline-2 outline-accent outline-offset-2 rounded-sm; }
}

@layer components {
  .container    { @apply max-w-site mx-auto px-[18px] md:px-8 lg:px-11; }
  .eyebrow      { @apply font-mono text-[13px] tracking-[0.06em] text-accent mb-4 m-0; }
  .section-title { @apply text-[27px] md:text-[36px] lg:text-[42px] font-space font-bold tracking-tight leading-none; }
  .lead         { @apply text-paper-dim text-[16px] md:text-[17px] lg:text-[19px] max-w-[60ch]; }
  .mono         { @apply font-mono text-[13px] tracking-[0.04em] text-paper-faint; }
}
```

`container`, `eyebrow`, `section-title`, `lead`, and `mono` appear across 6+ components each — kept as `@layer components` to avoid repeating long utility strings. Everything else goes inline in JSX.

---

## 4. Animation System

### 4a. `Reveal.js` — Full rewrite

Replace IntersectionObserver + CSS `.reveal`/`.is-in` pattern with Framer Motion `whileInView`. Reduced motion handled by `useReducedMotion()` hook (no CSS `@media` rule needed).

```jsx
"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 0.6,
        ease: [0.22, 0.61, 0.36, 1],
        delay: delay / 1000,
      }}
    >
      {children}
    </motion.div>
  );
}
```

**API unchanged** — all callers (`About`, `Projects`, `Skills`, `ExperienceAndCerts`, `Contact`) pass `delay` in milliseconds exactly as before. No changes needed in those components beyond removing the `reveal`/`is-in` CSS dependency.

### 4b. `Hero.js` — Framer Motion stagger

`Hero.js` becomes `"use client"`. The 6 staggered elements (eyebrow, h1, lead, cta, mono index, image) use Framer Motion `variants` with `staggerChildren` on the parent — no per-element `animation-delay` needed.

```jsx
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] } },
};
```

Wrap the hero text column in `<motion.div variants={container} initial="hidden" animate="show">` and each child element becomes `<motion.p variants={item}>`, `<motion.h1 variants={item}>`, etc. The hero image uses the same `item` variant.

`@keyframes riseIn` and all hero `animation` CSS rules are deleted from `globals.css`.

### 4c. `Curve.js` — `scaleX` unfold on scroll entry

`Curve.js` becomes `"use client"`. The wrapper div becomes `motion.div` with `whileInView` scaling from `scaleX: 0.5` to `scaleX: 1`, expanding outward from center. Fires once per curve.

```jsx
"use client";
import { motion } from "framer-motion";

const paths = {
  arch:   "M0,80 L0,50 C480,-24 960,-24 1440,50 L1440,80 Z",
  valley: "M0,80 L0,2  C480,78  960,78  1440,2  L1440,80 Z",
};

export default function Curve({ fill, variant = "arch" }) {
  return (
    <motion.div
      aria-hidden="true"
      className="absolute top-0 left-0 w-full leading-none -translate-y-[99%] pointer-events-none z-[1]"
      initial={{ scaleX: 0.5, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
      style={{ transformOrigin: "center" }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block w-full h-[clamp(52px,7vw,96px)]"
      >
        <path d={paths[variant]} fill={fill} />
      </svg>
    </motion.div>
  );
}
```

Note: the SVG `height` uses a single `clamp()` — this is kept as an arbitrary value since it's one value on an SVG element and splitting into three breakpoints would be noise.

---

## 5. `clamp()` → Responsive Breakpoint Mapping

| Usage | Old CSS | Tailwind |
|---|---|---|
| Hero `h1` | `clamp(34px, 5.5vw, 62px)` | `text-[34px] md:text-[48px] lg:text-[62px]` |
| Section titles | `clamp(27px, 4.3vw, 42px)` | `text-[27px] md:text-[36px] lg:text-[42px]` (via `.section-title`) |
| Lead text | `clamp(16px, 2.1vw, 19px)` | `text-[16px] md:text-[17px] lg:text-[19px]` (via `.lead`) |
| Container padding | `clamp(18px, 4.5vw, 44px)` | `px-[18px] md:px-8 lg:px-11` (via `.container`) |
| Section padding-y | `clamp(40px, 5.5vw, 72px)` | `py-10 md:py-14 lg:py-[72px]` |
| Project `h3` | `clamp(25px, 3.8vw, 38px)` | `text-[25px] md:text-[32px] lg:text-[38px]` |
| Contact `h2` | `clamp(30px, 5.5vw, 56px)` | `text-[30px] md:text-[44px] lg:text-[56px]` |
| Contact email | `clamp(20px, 3.4vw, 30px)` | `text-[20px] md:text-[26px] lg:text-[30px]` |
| Hero padding-top | `clamp(40px, 6vw, 76px)` | `pt-10 md:pt-14 lg:pt-[76px]` |
| Hero padding-bottom | `clamp(28px, 4.5vw, 52px)` | `pb-7 md:pb-10 lg:pb-[52px]` |
| About body text | `clamp(17px, 2.4vw, 21px)` | `text-[17px] md:text-[19px] lg:text-[21px]` |
| Project margins | `clamp(18px, 3vw, 36px)` | `mt-[18px] md:mt-6 lg:mt-9` |
| Project gap | `clamp(24px, 4vw, 52px)` | `gap-6 md:gap-8 lg:gap-[52px]` |
| Project padding | `clamp(28px, 4.5vw, 52px)` | `py-7 md:py-10 lg:py-[52px]` |
| XP/Certs gap | `clamp(30px, 5vw, 60px)` | `gap-8 md:gap-10 lg:gap-[60px]` |

---

## 6. Component-by-Component Migration

### `Nav.js`
- `nav` → `sticky top-0 z-50 bg-[rgba(11,12,14,0.86)] backdrop-blur-sm backdrop-saturate-[120%] border-b border-ink-line`
  - Note: Tailwind's opacity modifier (`bg-ink-base/86`) requires CSS vars in RGB channel format. Since we keep vars as hex, use the arbitrary rgba value directly for the one place that needs transparency.
- `nav-inner` → `container flex items-center justify-between h-[58px]`
- `nav-name` → `font-space font-bold text-[16px] tracking-[-0.01em]`
- `nav-links` → `flex gap-[26px]` with `sm:gap-[14px]` media equivalent via `max-sm:gap-[14px]`
- `nav-links a` → `text-[14px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper`

### `Hero.js`
- Becomes `"use client"` for Framer Motion
- `sec base hero` → `relative bg-ink-base pt-10 md:pt-14 lg:pt-[76px] pb-7 md:pb-10 lg:pb-[52px]`
- `hero-inner` → `container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center`
- `btn-primary` → `inline-block px-[26px] py-3 bg-accent text-ink-base font-space font-bold text-[15px] rounded-[6px] tracking-[-0.01em] transition-opacity duration-[180ms] ease-site hover:opacity-[0.82]`
- `btn-ghost` → `inline-block px-[26px] py-3 border border-ink-line text-paper-dim font-space font-[500] text-[15px] rounded-[6px] transition-[border-color,color] duration-200 ease-site hover:border-paper-dim hover:text-paper`
- `hero-img` → `relative aspect-[4/5] md:aspect-[4/5] bg-ink-raised border border-ink-line overflow-hidden` with `max-md:aspect-[4/3]`

### `About.js`
- `sec raised section` → `relative bg-tone-raised py-10 md:py-14 lg:py-[72px]`
- Body paragraphs: inline `style={{ fontSize: "clamp(...)" }}` → `className="text-[17px] md:text-[19px] lg:text-[21px]"`

### `Projects.js`
- `sec base section` → `relative bg-ink-base py-10 md:py-14 lg:py-[72px]`
- `project` → `grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 lg:gap-[52px] items-center py-7 md:py-10 lg:py-[52px] border-t border-ink-line first:border-t-0`
- Even project image order: handled by JS conditional on the media div — `className={idx % 2 !== 0 ? "md:order-2" : ""}`. No CSS nth-child needed.
- `project-media` → `relative aspect-[4/3] bg-ink-raised border border-ink-line rounded-[8px] overflow-hidden group-hover:[&_img]:scale-[1.035]`
- `metric` → `bg-ink-raised border border-ink-line rounded-[6px] p-[10px_14px]`
- `project-link` → `inline-block mt-4 text-[14px] text-accent border-b border-transparent transition-[border-color] duration-[180ms] ease-site hover:border-accent`

### `Skills.js`
- `sec raised section` → same as About
- `skills-grid` → `grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-px bg-ink-line border border-ink-line rounded-[8px] overflow-hidden mt-[30px]`
- `skill-cell` → `bg-tone-raised p-[20px_22px] transition-[background,box-shadow] duration-200 ease-site hover:bg-ink-raised hover:shadow-[inset_3px_0_0_var(--accent)]`
- `skill-cell h3` → `font-mono text-[12px] font-normal tracking-[0.08em] text-accent mb-[11px]`

### `ExperienceAndCerts.js`
- `two-col` → `container grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-10 lg:gap-[60px]`
- `xp-item` → `border-t border-ink-line pt-5 mt-5 first:border-t-0 first:mt-0 first:pt-0`
- `xp-points li` bullet → `before:absolute before:left-0 before:top-[11px] before:w-[6px] before:h-px before:bg-accent`

### `Contact.js`
- `sec raised section contact` → same raised section pattern
- `contact-mail` → `inline-block mt-[18px] font-space font-bold text-[20px] md:text-[26px] lg:text-[30px] text-accent border-b border-transparent transition-[border-color] duration-200 ease-site hover:border-accent`

### `Footer.js`
- `footer` → `py-8 bg-ink-base`
- `footer-inner` → `container flex justify-between items-center gap-5 flex-wrap`
- `footer-links a` → `text-[14px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-accent`

---

## 7. Files Unchanged

- `lib/content.js`
- `app/page.js`
- `app/layout.js`
- `next.config.mjs`
- `jsconfig.json`

---

## 8. Files Deleted / Gutted

- `globals.css` — all class definitions removed; file shrinks from 163 lines to ~20 lines

---

## 9. Success Criteria

- Site renders identically to pre-migration at all breakpoints
- No semantic CSS class names remain in JSX (except `container`, `eyebrow`, `section-title`, `lead`, `mono` from `@layer components`)
- All animations driven by Framer Motion — zero CSS `animation` or `transition` properties outside `@layer base`
- `globals.css` contains no class definitions — only `@tailwind` directives, `:root` tokens, `@layer base`, and `@layer components` utilities
- Reduced motion: all Framer Motion animations respect `useReducedMotion()`
