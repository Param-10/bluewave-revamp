# Project Architecture

## High-level structure
- `src/layouts/BaseLayout.astro`: global page shell, metadata, fonts, header/footer composition.
- `src/components/`: reusable UI sections (header, footer, section heading, CTA section).
- `src/pages/`: route-level Astro pages.
- `src/data/company.ts`: centralized content and factual data model.
- `src/styles/global.css`: global Tailwind layers and base custom styling.
- `public/`: static assets and public crawl files (`favicon.svg`, `og-image.svg`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`).
- `vercel.json`: canonical host redirect and response headers when deployed on Vercel.

## Routing
- `/` home
- `/services/`
- `/products/`
- `/industries/`
- `/about/`
- `/careers/`
- `/contact/`
- `/process/`
- `/404.html`

## Content organization
- Single source file (`src/data/company.ts`) contains:
  - site metadata
  - navigation
  - services
  - products
  - industries
  - process pillars and testing methods
  - contact data
  - careers roles
  - legacy capability groups
- Benefits:
  - easy content maintenance
  - low-risk copy updates
  - consistent messaging across pages

## Reusable component model
- `Header.astro`: desktop/mobile navigation, active route states, accessible mobile toggle.
- `Footer.astro`: site links and contact channels.
- `SectionHeading.astro`: consistent section headline/intro structure.
- `CTASection.astro`: reusable conversion band with primary/secondary actions.

## Styling strategy
- Tailwind CSS 4 through the first-party Vite plugin, with extended design tokens retained in `tailwind.config.mjs`.
- Global visual atmosphere through layered background gradients and restrained shadows.
- Typography and spacing system enforced through shared classes and section patterns.

## Motion and scroll behavior
- `src/layouts/BaseLayout.astro` loads lockfile-pinned Lenis and GSAP packages through the local Vite bundle as progressive enhancements.
- The scroll model follows Locomotive Scroll 5's Lenis-based direction, but uses Lenis directly to avoid an extra wrapper layer.
- `src/scripts/scrollExperience.ts` coordinates smooth scrolling, anchor offsets, and IntersectionObserver-triggered reveal timing.
- Reduced-motion users keep native static scrolling with no reveal or parallax transforms.

## Build and output
- Static output with Astro (`npm run build`).
- Output directory: `dist/`.
- Canonical origin: `https://coefficientindia.com/`.
- Local and production base path: `/`.
- Required build runtime: Node.js 22.23.4 or newer.

## Security boundary

- No server routes, backend, authentication, database, forms endpoint, cookies, or browser storage.
- Repository-controlled content is escaped by Astro; the controlled JSON-LD insertion escapes `<` before rendering.
- Third-party runtime libraries are served from the local build, not a public CDN.
- Static output can be published to the company's web server or Vercel. Vercel applies the response policy in `vercel.json`; other hosts require equivalent server configuration.
