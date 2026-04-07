# AGENTS.md

Guidance for future coding agents working on this repository.

## Mission
Maintain and extend a premium static company website for CoEfficient with high visual quality, strong content discipline, and clean maintainable code.

## Required stack and boundaries
- Use Astro + TypeScript + Tailwind CSS.
- Keep the site static (no backend/CMS/auth/dashboard features).
- Keep client-side JavaScript minimal and purposeful.
- Preserve GitHub Pages compatibility.

## Core conventions
- Centralize editable copy in `src/data/company.ts`.
- Keep page templates in `src/pages/` and shared UI in `src/components/`.
- Keep layout and metadata logic in `src/layouts/BaseLayout.astro`.
- Preserve semantic HTML, heading hierarchy, and keyboard-accessible interactions.

## Design system rules
- Maintain premium, restrained, corporate visual tone.
- Keep typography pairing intentional (`Cormorant Garamond` + `Source Sans 3`).
- Use existing color tokens in Tailwind config and avoid arbitrary one-off colors unless justified.
- Use subtle motion only; respect `prefers-reduced-motion`.
- Ensure all new sections are responsive across mobile/tablet/desktop.

## Content rules
- Treat `https://coefficientindia.com/` and documented migration files as source of truth.
- Remove spam/injected/irrelevant legacy artifacts.
- Do not invent new facts (clients, awards, metrics, offices, case studies).
- If uncertain, put TODO markers in documentation files, not in live UI copy.

## SEO and accessibility rules
- Each page must include a unique title and meta description via layout props.
- Keep canonical URLs and Open Graph metadata intact.
- Preserve focus-visible styles and contrast-safe UI components.
- Include meaningful link text and alt text when adding non-decorative images.

## Deployment rules
- Keep workflow in `.github/workflows/deploy.yml` functional.
- Keep production base path behavior intact (`/bluewave-revamp` in production).
- Update `public/sitemap.xml` and `public/robots.txt` when routes change.

## Change management
- Prefer small, reviewable edits with clear intent.
- Update docs when IA, content model, or deployment behavior changes.
- Run `npm run build` before finalizing significant edits.
