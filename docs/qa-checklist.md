# QA Checklist

## Automated checks
- [x] `npm run build` passes locally.
- [x] `npx astro check` passes with 0 errors, 0 warnings, and 0 hints.
- [x] `git diff --check` passes.

## Local responsive checks
- [ ] 360px
- [ ] 375px
- [ ] 768px
- [ ] 1024px
- [ ] 1440px

## Accessibility checks
- [ ] Heading hierarchy reviewed on every route
- [ ] Keyboard navigation reviewed across header, mobile menu, CTAs, and 404 game
- [ ] Focus states visible
- [ ] Reduced-motion mode reviewed
- [ ] Color contrast spot-checked

## Route checks
- [ ] `/`
- [ ] `/services/`
- [ ] `/products/`
- [ ] `/industries/`
- [ ] `/about/`
- [ ] `/careers/`
- [ ] `/contact/`
- [ ] `/process/`
- [ ] `/404`

## Production checks
- [ ] Production Vercel URL renders all primary routes
- [ ] Custom domain, robots.txt, and sitemap.xml verified after deployment

## Security note
Last observed npm audit note from 2026-04-07:

- `npm audit --omit=dev`: reports 3 vulnerabilities (Astro/Vite/esbuild chain), including 1 high advisory in current Astro major.
- `npm audit`: reports additional dev-only advisories from language tooling.
- Remediation path is Astro major upgrade (`npm audit fix --force`), which requires planned migration and regression testing.

Rerun `npm audit` before launch because advisories may change.
