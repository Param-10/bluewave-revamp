# AGENTS.md

Guidance for future coding agents working on this repository.

## Mission
Maintain and extend a premium static company website for CoEfficient with high visual quality, strong content discipline, and clean maintainable code.

## Required stack and boundaries
- Use Astro + TypeScript + Tailwind CSS.
- Use Node.js 22.23.4 or newer; Astro 7 does not support the repository's former Node 20 runtime.
- Keep the site static (no backend/CMS/auth/dashboard features).
- Keep client-side JavaScript minimal and purposeful.
- Preserve Vercel static hosting compatibility.

## Core conventions
- Centralize editable copy in `src/data/company.ts`.
- Keep page templates in `src/pages/` and shared UI in `src/components/`.
- Keep layout and metadata logic in `src/layouts/BaseLayout.astro`.
- Preserve semantic HTML, heading hierarchy, and keyboard-accessible interactions.

## Design system rules
- Maintain premium, restrained, corporate visual tone.
- Keep typography pairing intentional (`DM Sans` + `Geist Sans`).
- Use existing color tokens in Tailwind config and avoid arbitrary one-off colors unless justified.
- Use subtle motion only; respect `prefers-reduced-motion`.
- Ensure all new sections are responsive across mobile/tablet/desktop.

## Content rules
- Treat `docs/content-inventory.md` and the documented migration files as the source of truth for legacy content. `https://coefficientindia.com/` is now the canonical production target, so do not assume its current contents are the original migration source.
- Remove spam/injected/irrelevant legacy artifacts.
- Do not invent new facts (clients, awards, metrics, offices, case studies).
- If uncertain, put TODO markers in documentation files, not in live UI copy.
- Keep user-facing website copy clean, concise, and punchy. Avoid bloating UI copy for AI search crawlers.

## SEO and accessibility rules
- Each page must include a unique title and meta description via layout props.
- Keep canonical URLs and Open Graph metadata intact.
- Preserve focus-visible styles and contrast-safe UI components.
- Include meaningful link text and alt text when adding non-decorative images.
- Generate dynamic JSON-LD structured data (Organization & WebSite schemas) inside the head of `src/layouts/BaseLayout.astro` for search engines and entity recognition.
- Maintain `public/llms.txt` and `public/llms-full.txt` as a machine-readable directory and copy index for AI search engines (GEO/AEO).

## Deployment rules
- Primary production domain is `https://coefficientindia.com/`.
- Keep the static output deployable to the company's web server as well as Vercel.
- Preserve `https://bluewave-revamp.vercel.app/` as a deployment alias, not the canonical public URL.
- Do not add a GitHub Pages deployment workflow unless explicitly requested.
- Keep the production base path at `/`.
- Preserve the security headers and canonical `www` redirect in `vercel.json`.
- Update `public/sitemap.xml` and `public/robots.txt` when routes change.

## Change management
- Prefer small, reviewable edits with clear intent.
- Update docs when IA, content model, or deployment behavior changes.
- Run `npm run check`, `npm run build`, and `npm audit` before finalizing significant public-site edits.
