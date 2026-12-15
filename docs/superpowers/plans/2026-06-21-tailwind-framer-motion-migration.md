# Tailwind + Framer Motion Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the portfolio from a 163-line custom CSS file to Tailwind CSS utilities across all 10 components, with Framer Motion replacing all CSS animations.

**Architecture:** CSS custom properties (design tokens) remain in `:root`; `tailwind.config.js` maps them as named theme values so components write `bg-accent` not `bg-[var(--accent)]`. Framer Motion drives all motion: `whileInView` for scroll reveals, stagger variants for the hero, and a `scaleX` unfold for section dividers. `globals.css` shrinks from 163 lines to ~30 lines.

**Tech Stack:** Next.js 14, Tailwind CSS 3, PostCSS, Autoprefixer, Framer Motion 11

## Global Constraints

- Node/npm packages only — no CDN links
- All Tailwind arbitrary values use brackets: `text-[17px]`, `gap-[26px]`
- Easing array for Framer Motion: `[0.22, 0.61, 0.36, 1]` everywhere (matches `--ease` CSS var)
- `ease-site` Tailwind utility comes from `transitionTimingFunction.site` in config
- Nav backdrop uses `bg-[rgba(11,12,14,0.86)]` — NOT `bg-ink-base/86` (hex CSS vars break Tailwind's opacity modifier)
- Every animated component gets `"use client"` directive
- `useReducedMotion()` must be respected in every Framer Motion component
- Shared utility classes kept in `@layer components`: `.container`, `.eyebrow`, `.section-title`, `.lead`, `.mono`
- Files NOT touched: `lib/content.js`, `app/page.js`, `app/layout.js`, `next.config.mjs`, `jsconfig.json`

---

## File Map

| File | Action |
|---|---|
| `package.json` | Modified — add 4 dependencies |
| `tailwind.config.js` | Created |
| `postcss.config.js` | Created |
| `app/globals.css` | Modified — gutted from 163 → ~30 lines |
| `components/Reveal.js` | Rewritten — Framer Motion `whileInView` |
| `components/Curve.js` | Rewritten — Framer Motion `scaleX` unfold |
| `components/Hero.js` | Rewritten — `"use client"`, Framer Motion stagger + Tailwind |
| `components/Nav.js` | Modified — Tailwind utilities |
| `components/About.js` | Modified — Tailwind utilities, remove inline `clamp()` styles |
| `components/Projects.js` | Modified — Tailwind utilities, group-hover, idx-based ordering |
| `components/Skills.js` | Modified — Tailwind utilities |
| `components/ExperienceAndCerts.js` | Modified — Tailwind utilities, `before:` bullet pseudo-elements |
| `components/Contact.js` | Modified — Tailwind utilities |
| `components/Footer.js` | Modified — Tailwind utilities |

---

## Task 1: Install dependencies + create config files

**Files:**
- Modify: `package.json`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`

**Interfaces:**
- Produces: `bg-ink-base`, `text-accent`, `font-space`, `font-mono`, `max-w-site`, `ease-site` Tailwind utilities available to all later tasks

- [ ] **Step 1: Install packages**

```bash
npm install tailwindcss postcss autoprefixer framer-motion
```

Expected: packages appear in `node_modules`, `package.json` updated with 4 new entries under `dependencies`.

- [ ] **Step 2: Create `tailwind.config.js`**

Create this file at the project root (`c:\Users\Alvin Dogba Jr\Desktop\alvin-portfolio\alvin-portfolio\tailwind.config.js`):

```js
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
```

- [ ] **Step 3: Create `postcss.config.js`**

Create this file at the project root:

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 4: Add `@tailwind` directives to top of `globals.css`**

Open `app/globals.css`. Add these three lines at the very top, before the existing `:root` block. Do NOT remove anything else yet — all existing CSS stays in place for now.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ============================================================
   DESIGN TOKENS — change a value here and it updates everywhere.
   ... rest of existing file unchanged ...
```

- [ ] **Step 5: Verify dev server starts**

```bash
npm run dev
```

Navigate to `http://localhost:3000`. Site should look identical to before — existing CSS class definitions are still present and will override Tailwind's preflight on styled elements. If you see dramatic layout changes, the `@tailwind` directives may have been placed incorrectly (they must come first). Fix positioning and re-check.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json tailwind.config.js postcss.config.js app/globals.css
git commit -m "chore: install tailwind, postcss, framer-motion; add config files"
```

---

## Task 2: Rewrite `Reveal.js` with Framer Motion

**Files:**
- Modify: `components/Reveal.js`

**Interfaces:**
- Consumes: `framer-motion` package from Task 1
- Produces: `<Reveal delay={number}>` — same props API as before, now driven by Framer Motion. All existing callers (`About`, `Projects`, `Skills`, `ExperienceAndCerts`, `Contact`) require no changes.

- [ ] **Step 1: Replace `components/Reveal.js` entirely**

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

- [ ] **Step 2: Verify scroll reveals work**

Run `npm run dev`. Scroll slowly through the page. Each section's content (About, Projects, Skills, Experience, Contact) should fade up into view as it enters the viewport. The animation fires once per section — scrolling back up and down again should NOT re-trigger it. On a device/browser with `prefers-reduced-motion: reduce` set, elements should appear immediately with no animation.

- [ ] **Step 3: Commit**

```bash
git add components/Reveal.js
git commit -m "feat: replace Reveal IntersectionObserver with Framer Motion whileInView"
```

---

## Task 3: Rewrite `Curve.js` with Framer Motion + Tailwind

**Files:**
- Modify: `components/Curve.js`

**Interfaces:**
- Consumes: `framer-motion` from Task 1
- Produces: `<Curve fill={string} variant="arch"|"valley">` — same props API as before, now with `scaleX` entrance animation and Tailwind positioning classes

- [ ] **Step 1: Replace `components/Curve.js` entirely**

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

Note: the SVG height retains `clamp()` as an arbitrary value — it's a single SVG attribute where breakpoint splitting adds noise without benefit.

- [ ] **Step 2: Verify curve animations**

Run `npm run dev`. Scroll to each section boundary. Each curve divider should expand outward from the center (scaleX: 0.5 → 1) as the section enters the viewport. Both `arch` curves (About, Skills, Contact) and `valley` curves (Projects, Experience) should animate. The `.curve` CSS class is still in `globals.css` at this point — that's expected and will be cleaned up in Task 12.

- [ ] **Step 3: Commit**

```bash
git add components/Curve.js
git commit -m "feat: add Framer Motion scaleX unfold animation to Curve component"
```

---

## Task 4: Rewrite `Hero.js` with Framer Motion stagger + Tailwind

**Files:**
- Modify: `components/Hero.js`

**Interfaces:**
- Consumes: `framer-motion` from Task 1, Tailwind color/font utilities from Task 1
- Produces: Hero section with staggered entrance animation, no dependency on CSS `.hero`, `.hero-inner`, `.btn-primary`, `.btn-ghost` classes

- [ ] **Step 1: Replace `components/Hero.js` entirely**

```jsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/lib/content";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
  },
};

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative bg-ink-base pt-10 md:pt-14 lg:pt-[76px] pb-7 md:pb-10 lg:pb-[52px]"
    >
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
        {/* Text column — staggered children */}
        <motion.div
          variants={reduced ? undefined : container}
          initial={reduced ? false : "hidden"}
          animate={reduced ? false : "show"}
        >
          <motion.p
            variants={reduced ? undefined : item}
            className="eyebrow"
          >
            {profile.eyebrow}
          </motion.p>

          <motion.h1
            variants={reduced ? undefined : item}
            className="text-[34px] md:text-[48px] lg:text-[62px]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={reduced ? undefined : item}
            className="lead mt-[18px]"
          >
            {profile.thesis}
          </motion.p>

          <motion.div
            variants={reduced ? undefined : item}
            className="flex gap-[14px] mt-7 flex-wrap"
          >
            <a
              href="#work"
              className="inline-block px-[26px] py-3 bg-accent text-ink-base font-space font-bold text-[15px] rounded-[6px] tracking-[-0.01em] transition-opacity duration-[180ms] ease-site hover:opacity-[0.82]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-block px-[26px] py-3 border border-ink-line text-paper-dim font-space font-[500] text-[15px] rounded-[6px] transition-[border-color,color] duration-200 ease-site hover:border-paper-dim hover:text-paper"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.p
            variants={reduced ? undefined : item}
            className="mono mt-5"
          >
            alvindogba.dev — systems in production
          </motion.p>
        </motion.div>

        {/* Hero image — independent entrance, timed to sit within the stagger */}
        <motion.div
          className="relative aspect-[4/5] max-md:aspect-[4/3] bg-ink-raised border border-ink-line overflow-hidden"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={reduced ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1], delay: 0.2 }}
        >
          <Image
            src={profile.heroImage}
            alt={profile.name}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify hero section**

Run `npm run dev`. On page load, the hero should animate: eyebrow fades up first, then name, then thesis, then buttons, then mono text — each ~100ms apart. The profile image fades up at 200ms. With `prefers-reduced-motion: reduce`, all elements appear immediately. Visually compare to the old layout: two-column grid on desktop, single column on mobile (< 768px), image switches to `aspect-[4/3]` on mobile.

- [ ] **Step 3: Commit**

```bash
git add components/Hero.js
git commit -m "feat: migrate Hero to Framer Motion stagger + Tailwind utilities"
```

---

## Task 5: Migrate `Nav.js` to Tailwind

**Files:**
- Modify: `components/Nav.js`

**Interfaces:**
- Consumes: `.container` from `@layer components` (still in globals.css at this point), Tailwind color/font utilities
- Produces: Nav with no dependency on `.nav`, `.nav-inner`, `.nav-name`, `.nav-links` CSS classes

- [ ] **Step 1: Replace `components/Nav.js` entirely**

```jsx
import { profile } from "@/lib/content";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-[rgba(11,12,14,0.86)] backdrop-blur-[3px] backdrop-saturate-[120%] border-b border-ink-line">
      <div className="container flex items-center justify-between h-[58px]">
        <a href="#top" className="font-space font-bold text-[16px] tracking-[-0.01em]">
          {profile.name}
        </a>
        <nav className="flex gap-[26px] max-sm:gap-[14px]">
          <a href="#work"    className="text-[14px] max-sm:text-[13px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">Work</a>
          <a href="#about"   className="text-[14px] max-sm:text-[13px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">About</a>
          <a href="#contact" className="text-[14px] max-sm:text-[13px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">Contact</a>
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Verify nav**

Run `npm run dev`. The nav should be sticky at the top. Background should appear semi-transparent (rgba black at 86% opacity) with a subtle blur behind it. On mobile (< 640px) link gap and font size should shrink. Hover on nav links should shift color from `--paper-dim` to `--paper`.

- [ ] **Step 3: Commit**

```bash
git add components/Nav.js
git commit -m "feat: migrate Nav to Tailwind utilities"
```

---

## Task 6: Migrate `About.js` to Tailwind

**Files:**
- Modify: `components/About.js`

**Interfaces:**
- Consumes: `<Reveal>` from Task 2, `<Curve>` from Task 3, `.eyebrow`, `.section-title` from `@layer components`
- Produces: About section with no dependency on `.sec`, `.raised`, `.section` CSS classes; inline `clamp()` styles replaced with Tailwind responsive classes

- [ ] **Step 1: Replace `components/About.js` entirely**

```jsx
import { about } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function About() {
  return (
    <section id="about" className="relative bg-tone-raised py-10 md:py-14 lg:py-[72px]">
      <Curve fill="#111827" variant="arch" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">about</p>
          <h2 className="section-title mt-2 mb-7">Self-taught. Production-proven.</h2>
          <div className="max-w-[62ch]">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-[17px] md:text-[19px] lg:text-[21px] ${
                  i === 0 ? "text-paper" : "text-paper-dim mt-[1.3em]"
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify About section**

Run `npm run dev`. Scroll to the About section. The section background should be `--tone-raised` (#111827). The curve divider at the top should animate in. Text sizes should scale across breakpoints: smallest on mobile, largest on desktop (17px → 19px → 21px). First paragraph in full `--paper` white, subsequent paragraphs in dimmer `--paper-dim`.

- [ ] **Step 3: Commit**

```bash
git add components/About.js
git commit -m "feat: migrate About to Tailwind utilities, remove inline clamp() styles"
```

---

## Task 7: Migrate `Projects.js` to Tailwind

**Files:**
- Modify: `components/Projects.js`

**Interfaces:**
- Consumes: `<Reveal>` from Task 2, `<Curve>` from Task 3, `.eyebrow`, `.section-title`, `.lead`, `.mono` from `@layer components`
- Produces: Projects section with no dependency on `.project`, `.project-media`, `.project-body`, `.metrics`, `.metric`, `.stack`, `.project-link` CSS classes; even/odd image ordering done via JS conditional; hover zoom done via Tailwind `group`/`group-hover`

- [ ] **Step 1: Replace `components/Projects.js` entirely**

```jsx
import Image from "next/image";
import { projects } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function Projects() {
  return (
    <section id="work" className="relative bg-ink-base py-10 md:py-14 lg:py-[72px]">
      <Curve fill="#0b0c0e" variant="valley" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">selected work</p>
          <h2 className="section-title">Systems, not screenshots.</h2>
          <p className="lead mt-3">
            Three platforms in production — built and led, end to end.
          </p>
        </Reveal>

        <div className="mt-[18px] md:mt-6 lg:mt-9">
          {projects.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 80}>
              <article className="group grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 lg:gap-[52px] items-center py-7 md:py-10 lg:py-[52px] border-t border-ink-line first:border-t-0">
                <div
                  className={`relative aspect-[4/3] bg-ink-raised border border-ink-line rounded-[8px] overflow-hidden ${
                    idx % 2 !== 0 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={p.image}
                    alt={`${p.title} — ${p.kind}`}
                    fill
                    sizes="(max-width: 760px) 100vw, 540px"
                    className="object-contain object-center transition-transform duration-[550ms] ease-site group-hover:scale-[1.035]"
                  />
                </div>

                <div>
                  <p className="text-paper-faint text-[14px]">{p.kind}</p>
                  <h3 className="text-[25px] md:text-[32px] lg:text-[38px] font-space font-bold tracking-tight leading-none mb-[6px]">
                    {p.title}
                  </h3>
                  <p className="mono mt-1">
                    {p.id} · {p.index}
                  </p>

                  <p className="text-paper-dim mt-4 mb-4">{p.summary}</p>
                  <p className="text-[14px] text-paper-dim mb-4">
                    Role: <strong className="text-paper font-[500]">{p.role}</strong>
                  </p>

                  {p.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-[10px] my-[18px]">
                      {p.metrics.map(([key, val]) => (
                        <div
                          key={key}
                          className="bg-ink-raised border border-ink-line rounded-[6px] p-[10px_14px]"
                        >
                          <div className="font-space font-bold text-[22px]">{val}</div>
                          <div className="text-[12px] text-paper-faint">{key}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="font-mono text-[13px] text-paper-faint tracking-[0.02em]">
                    {p.stack.join("  ·  ")}
                  </p>

                  {p.link && (
                    <a
                      className="inline-block mt-4 text-[14px] text-accent border-b border-transparent transition-[border-color] duration-[180ms] ease-site hover:border-accent"
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit project →
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify Projects section**

Run `npm run dev`. Scroll to Work section. Verify:
- Project 1 (Nemis): image on left, text on right
- Project 2 (Karnue): image on right (`md:order-2`), text on left
- Project 3 (Zongea): image on left, text on right
- Hovering any project card should zoom the image slightly (`scale-[1.035]`)
- Metrics chips visible for Nemis and Zongea
- On mobile, all columns collapse to single-column, images always above text

- [ ] **Step 3: Commit**

```bash
git add components/Projects.js
git commit -m "feat: migrate Projects to Tailwind utilities with group-hover and idx ordering"
```

---

## Task 8: Migrate `Skills.js` to Tailwind

**Files:**
- Modify: `components/Skills.js`

**Interfaces:**
- Consumes: `<Reveal>` from Task 2, `<Curve>` from Task 3, `.eyebrow`, `.section-title` from `@layer components`
- Produces: Skills section with no dependency on `.skills-grid`, `.skill-cell` CSS classes; CSS Grid `auto-fit` preserved via arbitrary value

- [ ] **Step 1: Replace `components/Skills.js` entirely**

```jsx
import { skills } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function Skills() {
  return (
    <section id="skills" className="relative bg-tone-raised py-10 md:py-14 lg:py-[72px]">
      <Curve fill="#111827" variant="arch" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">stack</p>
          <h2 className="section-title">What I build with.</h2>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-px bg-ink-line border border-ink-line rounded-[8px] overflow-hidden mt-[30px]">
            {skills.map(([group, items]) => (
              <div
                key={group}
                className="bg-tone-raised p-[20px_22px] transition-[background,box-shadow] duration-200 ease-site hover:bg-ink-raised hover:shadow-[inset_3px_0_0_var(--accent)]"
              >
                <h3 className="font-mono text-[12px] font-normal tracking-[0.08em] text-accent mb-[11px]">
                  {group}
                </h3>
                <ul className="list-none m-0 p-0">
                  {items.map((it) => (
                    <li key={it} className="text-paper-dim text-[15px] py-[3px]">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify Skills section**

Run `npm run dev`. Scroll to the Skills/Stack section. The grid should auto-fit cells at a minimum of 210px wide. Hovering a cell should shift its background to `--ink-raised` and show a 3px left accent-colored inset shadow. The grid outer border and 1px gap between cells should be visible.

- [ ] **Step 3: Commit**

```bash
git add components/Skills.js
git commit -m "feat: migrate Skills to Tailwind utilities"
```

---

## Task 9: Migrate `ExperienceAndCerts.js` to Tailwind

**Files:**
- Modify: `components/ExperienceAndCerts.js`

**Interfaces:**
- Consumes: `<Reveal>` from Task 2, `<Curve>` from Task 3, `.eyebrow` from `@layer components`
- Produces: Experience + Certs section with no dependency on `.two-col`, `.xp-item`, `.xp-head`, `.xp-role`, `.xp-org`, `.xp-period`, `.xp-points`, `.cert-item` CSS classes; bullet points via Tailwind `before:` pseudo-element utilities

- [ ] **Step 1: Replace `components/ExperienceAndCerts.js` entirely**

```jsx
import { experience, certifications } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function ExperienceAndCerts() {
  return (
    <section id="experience" className="relative bg-ink-base py-10 md:py-14 lg:py-[72px]">
      <Curve fill="#0b0c0e" variant="valley" />
      <div className="container grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-10 lg:gap-[60px]">
        <Reveal>
          <div>
            <p className="eyebrow">experience</p>
            {experience.map((x) => (
              <div
                key={x.role}
                className="border-t border-ink-line pt-5 mt-5 first:border-t-0 first:mt-0 first:pt-0"
              >
                <div className="flex justify-between items-baseline gap-4 flex-wrap">
                  <div>
                    <div className="font-space font-bold text-[19px]">{x.role}</div>
                    <div className="text-paper-dim text-[15px] mt-[2px]">{x.org}</div>
                  </div>
                  <div className="font-mono text-[12px] text-paper-faint whitespace-nowrap">
                    {x.period}
                  </div>
                </div>
                <ul className="list-none m-0 p-0 mt-[14px]">
                  {x.points.map((pt, i) => (
                    <li
                      key={i}
                      className="relative pl-[18px] text-paper-dim text-[15px] mb-2 before:content-[''] before:absolute before:left-0 before:top-[11px] before:w-[6px] before:h-px before:bg-accent"
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div>
            <p className="eyebrow">certifications</p>
            {certifications.map(([name, detail]) => (
              <div
                key={name}
                className="border-t border-ink-line py-[15px] first:border-t-0 first:pt-0"
              >
                <div className="font-[500] text-[15px]">{name}</div>
                <div className="text-paper-faint text-[14px]">{detail}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify Experience and Certs section**

Run `npm run dev`. Scroll to the Experience section. Verify:
- Two-column layout on desktop (`md:grid-cols-[1.4fr_1fr]`), single column on mobile
- Each experience bullet has a short horizontal accent-colored dash at left (6px wide, 1px tall)
- Experience column reveals first, certifications column reveals ~80ms later
- `first:border-t-0` on both xp-items and cert-items removes the top border on the first entry

- [ ] **Step 3: Commit**

```bash
git add components/ExperienceAndCerts.js
git commit -m "feat: migrate ExperienceAndCerts to Tailwind, before: bullet pseudo-elements"
```

---

## Task 10: Migrate `Contact.js` to Tailwind

**Files:**
- Modify: `components/Contact.js`

**Interfaces:**
- Consumes: `<Reveal>` from Task 2, `<Curve>` from Task 3, `.eyebrow`, `.lead` from `@layer components`
- Produces: Contact section with no dependency on `.contact`, `.contact-mail` CSS classes

- [ ] **Step 1: Replace `components/Contact.js` entirely**

```jsx
import { profile } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-tone-raised py-10 md:py-14 lg:py-[72px]">
      <Curve fill="#111827" variant="arch" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">contact</p>
          <h2 className="text-[30px] md:text-[44px] lg:text-[56px] font-space font-bold tracking-tight leading-none">
            Let&rsquo;s build something that ships.
          </h2>
          <p className="lead mt-4">
            Open to full-stack roles and serious freelance work. The fastest way to reach me is email.
          </p>
          <a
            className="inline-block mt-[18px] font-space font-bold text-[20px] md:text-[26px] lg:text-[30px] text-accent border-b border-transparent transition-[border-color] duration-200 ease-site hover:border-accent"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify Contact section**

Run `npm run dev`. Scroll to Contact. The heading should scale from 30px on mobile to 56px on large screens. The email address should be in accent color with an underline that appears on hover. Background should be `--tone-raised` (matching About and Skills sections).

- [ ] **Step 3: Commit**

```bash
git add components/Contact.js
git commit -m "feat: migrate Contact to Tailwind utilities"
```

---

## Task 11: Migrate `Footer.js` to Tailwind

**Files:**
- Modify: `components/Footer.js`

**Interfaces:**
- Consumes: `.mono` from `@layer components`, Tailwind color/font utilities
- Produces: Footer with no dependency on `.footer`, `.footer-inner`, `.footer-links` CSS classes

- [ ] **Step 1: Replace `components/Footer.js` entirely**

```jsx
import { profile } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 bg-ink-base">
      <div className="container flex justify-between items-center gap-5 flex-wrap">
        <span className="mono">
          © {year} {profile.name} · Built with Next.js
        </span>
        <nav className="flex gap-6">
          <a
            className="text-[14px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-accent"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-[14px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-accent"
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-[14px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-accent"
            href={profile.links.resume}
          >
            Résumé
          </a>
        </nav>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify Footer**

Run `npm run dev`. Scroll to bottom. Copyright text in mono style on the left, nav links on the right. Hovering links shifts from `--paper-dim` to `--accent`. On very narrow screens, the flex row should wrap.

- [ ] **Step 3: Commit**

```bash
git add components/Footer.js
git commit -m "feat: migrate Footer to Tailwind utilities"
```

---

## Task 12: Finalize `globals.css` — remove all old class definitions

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: All previous tasks (all components now use Tailwind; no component depends on old CSS classes)
- Produces: `globals.css` reduced to ~30 lines; zero class definitions outside `@layer`

- [ ] **Step 1: Replace `app/globals.css` entirely with the final version**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --ink-base:    #0b0c0e;
  --tone-raised: #111827;
  --ink-raised:  #1a2233;
  --ink-line:    #232830;
  --paper:       #e9ebed;
  --paper-dim:   #9aa0a7;
  --paper-faint: #686e76;
  --accent:      #6fa192;
}

@layer base {
  * { box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    @apply m-0 bg-ink-base text-paper font-inter text-[17px] leading-[1.65] antialiased overflow-x-hidden;
    text-rendering: optimizeLegibility;
  }

  ::selection {
    background: var(--accent);
    color: var(--ink-base);
  }

  a { @apply text-inherit no-underline; }

  img { @apply block max-w-full; }

  h1, h2, h3 {
    @apply font-space font-bold tracking-[-0.015em] leading-none m-0;
  }

  :focus-visible {
    @apply outline outline-2 outline-accent outline-offset-[3px] rounded-sm;
  }
}

@layer components {
  .container {
    @apply max-w-site mx-auto px-[18px] md:px-8 lg:px-11;
  }

  .eyebrow {
    @apply font-mono text-[13px] tracking-[0.06em] text-accent mb-4;
  }

  .section-title {
    @apply text-[27px] md:text-[36px] lg:text-[42px] font-space font-bold tracking-tight leading-none;
  }

  .lead {
    @apply text-paper-dim text-[16px] md:text-[17px] lg:text-[19px] max-w-[60ch];
  }

  .mono {
    @apply font-mono text-[13px] tracking-[0.04em] text-paper-faint;
  }
}
```

- [ ] **Step 2: Full visual regression check**

Run `npm run dev`. Do a complete scroll through the entire page and verify each section:

| Section | What to check |
|---|---|
| Nav | Sticky, blurred, semi-transparent; links color-shift on hover |
| Hero | Staggered entrance animation; two-column on desktop, one on mobile; image fills right column |
| About | `tone-raised` background; arch curve animates in; body text responsive sizing |
| Projects | Three projects; image/text alternates left/right on desktop; hover zooms image |
| Skills | Auto-fit grid; hover cell gets left accent shadow |
| Experience | Two-col layout; bullet dashes visible in accent color |
| Contact | `tone-raised` background; heading scales; email underlines on hover |
| Footer | Copyright + links row; links turn accent on hover |

If any section looks broken, the most likely cause is a component still referencing a deleted CSS class. Check the browser console for any Tailwind warnings. Open DevTools and inspect the element to confirm Tailwind classes are being applied.

- [ ] **Step 3: Check `prefers-reduced-motion`**

In Chrome DevTools → Rendering tab → Emulate CSS media feature `prefers-reduced-motion: reduce`. Reload the page. No animations should play — all Framer Motion components should render in their final state immediately.

- [ ] **Step 4: Check mobile layout**

In DevTools, toggle the device toolbar to a 375px width (iPhone). Verify:
- Hero is single column, image below text, `aspect-[4/3]`
- Projects are single column, images above text
- Experience and Skills collapse to single column
- Nav links shrink gap and font size

- [ ] **Step 5: Commit**

```bash
git add app/globals.css
git commit -m "feat: finalize globals.css — remove all old class definitions, Tailwind migration complete"
```
