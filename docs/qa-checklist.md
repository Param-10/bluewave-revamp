# QA Checklist

## Responsiveness
- [ ] Verify layout at 360px, 768px, 1024px, and 1440px widths.
- [ ] Confirm hero, navigation, and cards do not overflow on mobile.
- [ ] Confirm mobile menu opens/closes and remains keyboard accessible.

## Accessibility
- [ ] Validate heading hierarchy is logical on each page.
- [ ] Confirm visible focus states for links/buttons.
- [ ] Confirm keyboard navigation across header and mobile menu.
- [ ] Confirm color contrast is sufficient for text and controls.
- [ ] Confirm reduced-motion preference is respected.

## SEO and metadata
- [ ] Confirm each page has unique title and meta description.
- [ ] Confirm canonical links render per route.
- [ ] Confirm Open Graph metadata is present.
- [ ] Confirm `robots.txt` and `sitemap.xml` are published.

## Content quality
- [ ] Confirm migrated content matches legitimate source meaning.
- [ ] Confirm no spam/injected legacy links remain.
- [ ] Confirm no unverified facts or fabricated claims appear.
- [ ] Confirm contact emails are correct and clickable.

## Link and route integrity
- [ ] Check all internal navigation links.
- [ ] Check CTA links on every page.
- [ ] Check 404 page behavior.

## Performance discipline
- [ ] Ensure no unnecessary client-side libraries were introduced.
- [ ] Confirm static build output is generated cleanly.
- [ ] Confirm images/assets are optimized and appropriately sized.

## Pre-launch final checks
- [ ] `npm run build` passes locally.
- [ ] GitHub Actions workflow is green on `main`.
- [ ] Production Pages URL renders all primary routes correctly.
