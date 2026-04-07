# QA Checklist

## Responsiveness
- [x] Verify layout at 360px, 768px, 1024px, and 1440px widths.
- [x] Confirm hero, navigation, and cards do not overflow on mobile.
- [x] Confirm mobile menu opens/closes and remains keyboard accessible.

## Accessibility
- [x] Validate heading hierarchy is logical on each page.
- [x] Confirm visible focus states for links/buttons.
- [x] Confirm keyboard navigation across header and mobile menu.
- [x] Confirm color contrast is sufficient for text and controls.
- [x] Confirm reduced-motion preference is respected.

## SEO and metadata
- [x] Confirm each page has unique title and meta description.
- [x] Confirm canonical links render per route.
- [x] Confirm Open Graph metadata is present.
- [x] Confirm `robots.txt` and `sitemap.xml` are published.

## Content quality
- [x] Confirm migrated content matches legitimate source meaning.
- [x] Confirm no spam/injected legacy links remain.
- [x] Confirm no unverified facts or fabricated claims appear.
- [x] Confirm contact emails are correct and clickable.

## Link and route integrity
- [x] Check all internal navigation links.
- [x] Check CTA links on every page.
- [x] Check 404 page behavior.

## Performance discipline
- [x] Ensure no unnecessary client-side libraries were introduced.
- [x] Confirm static build output is generated cleanly.
- [x] Confirm images/assets are optimized and appropriately sized.

## Pre-launch final checks
- [x] `npm run build` passes locally.
- [x] GitHub Actions workflow is green on `main`.
- [x] Production Pages URL renders all primary routes correctly.

## Security review note (2026-04-07)
- `npm audit --omit=dev`: reports 3 vulnerabilities (Astro/Vite/esbuild chain), including 1 high advisory in current Astro major.
- `npm audit`: reports additional dev-only advisories from language tooling.
- Remediation path is Astro major upgrade (`npm audit fix --force`), which requires planned migration and regression testing.
