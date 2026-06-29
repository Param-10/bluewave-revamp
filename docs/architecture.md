# Project Architecture

## High-level structure
- `src/layouts/BaseLayout.astro`: global page shell, metadata, fonts, header/footer composition.
- `src/components/`: reusable UI sections (header, footer, section heading, CTA section).
- `src/pages/`: route-level Astro pages.
- `src/data/company.ts`: centralized content and factual data model.
- `src/styles/global.css`: global Tailwind layers and base custom styling.
- `public/`: static assets (`favicon.svg`, `og-image.svg`, `robots.txt`, `sitemap.xml`).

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
- Tailwind utility-first approach with extended design tokens in `tailwind.config.mjs`.
- Global visual atmosphere through layered background gradients and restrained shadows.
- Typography and spacing system enforced through shared classes and section patterns.

## Motion and scroll behavior
- `src/layouts/BaseLayout.astro` loads a pinned Locomotive Scroll 5 bundle as a progressive enhancement.
- The scroll initializer adds in-view reveal attributes to shared page sections and glass panels at runtime.
- Reduced-motion users keep native static scrolling with no reveal or parallax transforms.

## Build and output
- Static output with Astro (`npm run build`).
- Output directory: `dist/`.
- Production base path is environment-aware in `astro.config.mjs`.
