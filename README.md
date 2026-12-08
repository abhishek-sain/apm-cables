# APM Cables & Wires — Website

Next.js (App Router, TypeScript, Tailwind v4) rebuild of the APM Cables and Wires Pvt. Ltd.
marketing site, with a React Three Fiber 3D cable hero and exploded-layer visualization.

## Stack

- Next.js 16 (static export, `output: "export"`)
- React 19, TypeScript
- Tailwind CSS v4
- Three.js / @react-three/fiber / @react-three/drei
- GSAP + ScrollTrigger, Motion, Lenis

## Development

```bash
npm install
npm run dev
```

## Production build (static export)

```bash
NODE_ENV=production npm run build
```

Output is written to `out/`. The site is configured for GitHub Pages at the
`/apm-cables` base path (see `next.config.ts`); `NODE_ENV=production` must be
set for the base path to apply, matching what CI uses.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes `out/` to GitHub Pages via the Pages deployment API (repo's Pages
source is set to "GitHub Actions", not a branch).

Live site: https://abhishek-sain.github.io/apm-cables/

## Content

Product specs, pricing, and company details live in `src/data/products.ts`
and `src/data/company.ts`, migrated from the original static site. Sections
with no verified source (factory photos, company history, certification
scans) are marked with a visible "Content needed" placeholder rather than
invented content.
