# BlueWave / CoEfficient Website Revamp

A static, premium redesign of the CoEfficient company website built for GitHub Pages deployment.

## Project overview
- Rebuilt from scratch with Astro + TypeScript + Tailwind CSS.
- Legacy public content migrated from `https://coefficientindia.com/`.
- Spam/injected legacy artifacts removed.
- Architecture designed for maintainability with centralized content data.

## Stack
- Astro
- TypeScript
- Tailwind CSS
- Minimal client-side JavaScript (mobile nav toggle only)
- GitHub Actions for GitHub Pages deployment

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

## GitHub Pages notes
- Production base path is set to `/bluewave-revamp` in production mode.
- Workflow file: `.github/workflows/deploy.yml`
- Automatic deploy trigger: push to `main`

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
