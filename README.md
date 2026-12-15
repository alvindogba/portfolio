# Alvin Dogba Junior — Portfolio

A custom-built portfolio in **Next.js** (App Router). Dark, image-forward,
near-monochrome with a single desaturated sage accent. No templates, no
badges, no gradients, no glassmorphism, minimal motion.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## How to make it yours

Almost everything lives in **two places** — you rarely touch the components.

1. **Text & data:** `lib/content.js`
   - Your name, role, email, and links (replace the placeholder GitHub /
     LinkedIn / email).
   - The About paragraphs, projects, skills, experience, and certifications.
   - Verify the Nemis metrics before publishing.

2. **Images:** `public/images/`
   - Replace `hero.jpg`, `nemis.jpg`, `karnue.jpg`, `zongea.jpg` with your
     own high-quality images (keep the names, or update paths in content.js).
   - Drop your résumé PDF in `public/` as `Alvin_Dogba_Junior_Resume.pdf`
     so the footer "Résumé" link works.

3. **Recolor the whole site:** open `app/globals.css` and change one value —
   `--accent`. Everything else is built from these tokens at the top of the file.

## Sections

Hero · About · Work (case studies) · Stack · Experience + Certifications · Contact

## Deploy

Easiest: push to GitHub and import into **Vercel** (zero config for Next.js).
Render and AWS Amplify also work. Set no environment variables — it's static.

## Design notes

- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (metadata),
  loaded via `next/font` (self-hosted, no layout shift).
- The recurring monospace "system index" line under each project is the
  signature element — keep it factual and short.
- Motion is a single restrained fade-up on scroll and respects
  `prefers-reduced-motion`. To remove it entirely, delete the `<Reveal>`
  wrappers (or just the `.reveal` rules in globals.css).
