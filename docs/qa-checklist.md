# QA Checklist

Last reviewed: August 11, 2026

## Automated checks

- [x] Astro 7 static build completes: 9 pages.
- [x] Astro diagnostics: 0 errors, 0 warnings, 0 hints.
- [x] Full `npm audit`: 0 vulnerabilities.
- [x] Production-only `npm audit --omit=dev`: 0 vulnerabilities.
- [x] `git diff --check` passes.
- [x] Generated output contains no environment files, source maps, repository metadata, or review artifacts.

## Rendered responsive checks

- [x] 320 × 800
- [x] 390 × 844
- [x] 768 × 1024
- [x] 1280 × 900
- [x] 1440 × 1000
- [x] No horizontal overflow at the tested widths.
- [x] Mobile navigation appears below the desktop breakpoint only.
- [x] Desktop navigation appears at the desktop breakpoint.

## Accessibility and interaction checks

- [x] Every route has exactly one `h1`.
- [x] Keyboard skip link is visible on focus and targets the main content.
- [x] Mobile menu exposes `aria-expanded`, locks background scroll, closes with Escape, and restores focus.
- [x] Desktop active navigation state updates after route changes.
- [x] Email-copy buttons write the expected address and expose a visible success label.
- [x] Reduced-motion mode disables smooth-scroll enhancement and particle rendering.
- [x] The 404 route-repair interaction handles invalid and valid paths and returns to Home.
- [ ] A formal WCAG contrast audit with measured ratios is outside this functionality/security pass.

## Route and metadata checks

- [x] `/`
- [x] `/services/`
- [x] `/products/`
- [x] `/industries/`
- [x] `/about/`
- [x] `/careers/`
- [x] `/contact/`
- [x] `/process/`
- [x] Custom 404 content
- [x] Titles and descriptions are unique.
- [x] Canonical and Open Graph URLs use `https://coefficientindia.com/` in the current build.
- [x] No duplicate IDs were found on the tested routes.
- [x] No browser console errors, page errors, or failed requests were observed locally.

## Production checks

- [x] Vercel alias serves all primary routes.
- [x] Vercel alias returns HTTP 404 with the custom page for an unknown route.
- [x] Vercel alias serves `robots.txt`, `sitemap.xml`, `llms.txt`, and `llms-full.txt`.
- [x] `coefficientindia.com` directly serves the redesigned site from IIS/Plesk.
- [x] All eight public custom-domain routes return HTTP 200.
- [x] Main navigation, mobile menu, email copy, reduced motion, metadata, and the 404 game work on the custom domain.
- [ ] Publish the complete current `dist/` build; the deployed Process stylesheet currently returns HTTP 404.
- [ ] Configure the custom 404 page on IIS/Plesk; unknown paths currently show the generic server error page.
- [ ] Provision a valid certificate for `www.coefficientindia.com` and verify its canonical redirect without bypassing TLS validation.
- [ ] Configure and verify equivalent deployed security headers on IIS/Plesk, or move the domain to the Vercel deployment that applies `vercel.json`.
- [ ] Replace the alias URLs currently deployed in `robots.txt` and `sitemap.xml` with the canonical custom-domain URLs.

## Evidence boundaries

Local rendered QA validates the hardened build in this workspace. Production QA validates that the redesigned site is live on the custom domain, while also showing that the uploaded build is older and incomplete. The visible launch and the hardened production state are therefore tracked separately.
