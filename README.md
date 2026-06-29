# BlueWave / CoEfficient Website Revamp

A static, premium redesign of the CoEfficient company website built for Vercel static hosting.

## Project overview
- Rebuilt from scratch with Astro + TypeScript + Tailwind CSS.
- Legacy public content migrated from `https://coefficientindia.com/`.
- Spam/injected legacy artifacts removed.
- Architecture designed for maintainability with centralized content data.

## Stack
- Astro
- TypeScript
- Tailwind CSS
- Minimal client-side JavaScript for navigation, visual atmosphere, and focused interaction enhancements
- Lenis + GSAP progressive scrolling and reveal enhancement loaded from pinned CDN bundles
- Vercel static deployment

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open local app:
   - default Astro dev URL: `http://localhost:4321/`

## Development commands
- Start dev server: `npm run dev`
- Build static output: `npm run build`
- Preview production build: `npm run preview`

## Build output
- Static output directory: `dist/`

## Deployment notes
- Primary deployment: `https://bluewave-revamp.vercel.app/`
- Vercel builds use the root base path `/`.
- GitHub Pages deployment is not used; there is no GitHub Pages Actions workflow.
- `public/robots.txt` and `public/sitemap.xml` should point at the Vercel URL unless the production host changes.

## Documentation index
- Content inventory: `docs/content-inventory.md`
- Information architecture: `docs/information-architecture.md`
- Design system: `docs/design-system.md`
- Content strategy: `docs/content-strategy.md`
- Project architecture: `docs/architecture.md`
- Deployment guide: `docs/deployment.md`
- QA checklist: `docs/qa-checklist.md`

## Content governance summary
- Use current public site as factual source unless content is spam, corrupted, duplicated, or irrelevant.
- Do not add unverified claims, clients, awards, metrics, or case studies.
- Keep unresolved factual questions as TODO items in docs only.
