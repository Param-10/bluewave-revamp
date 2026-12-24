# Deployment Guide

## Deployment model

- Canonical production URL: `https://coefficientindia.com/`
- Current public host: Microsoft IIS/Plesk at `198.38.87.235`
- Vercel deployment alias: `https://bluewave-revamp.vercel.app/`
- Build output: static files in `dist/`
- Base path: `/`
- Required runtime: Node.js 22.23.4 or newer

GitHub Pages is not part of the deployment model.

## Before deployment

Use the lockfile and run the complete local gate:

```bash
npm ci
npm run check
npm run build
npm audit
```

Expected results:

- Astro diagnostics report no errors, warnings, or hints.
- Nine static pages build successfully.
- The dependency audit reports zero known vulnerabilities.
- `git diff --check` reports no whitespace errors.

The site remains compatible with Vercel static hosting. The custom domain is currently serving the generated static files from IIS/Plesk instead of Vercel.

## Platform configuration

`astro.config.mjs` sets the canonical site origin to `https://coefficientindia.com` and keeps the base path at `/`.

When the site is hosted on Vercel, `vercel.json` applies:

- a permanent `www.coefficientindia.com` to `coefficientindia.com` redirect;
- an enforced Content Security Policy;
- clickjacking, MIME-sniffing, referrer, permissions, cross-origin, and HSTS protections.

`vercel.json` is not read by IIS/Plesk. When the custom domain remains on IIS/Plesk, configure equivalent response headers, the `www` redirect, and the custom 404 through the hosting panel or an approved IIS configuration. Deploy this revision before judging production behavior; repository configuration does not affect an older upload.

## Publishing to the current IIS/Plesk origin

Publish the complete contents of `dist/` to the production document root as one matched build. Do not upload only changed HTML files: Astro asset filenames are content-hashed, and a partial upload can leave pages referring to missing CSS or JavaScript.

In Plesk/IIS:

1. Keep `coefficientindia.com` as the canonical site.
2. Issue or select a certificate that covers both `coefficientindia.com` and `www.coefficientindia.com`.
3. Redirect `www` to the apex only after HTTPS succeeds for `www`.
4. Map unknown paths to the generated custom 404 page while preserving HTTP 404 status.
5. Configure the response-header policy documented in `docs/security.md`.
6. Preserve existing mail-related MX and TXT records when changing DNS or hosting settings.

If production is moved to Vercel later, add both hostnames to the same Vercel project and use the exact DNS records shown in its Domains settings.

## Production verification

Check every route:

- `/`
- `/services/`
- `/products/`
- `/industries/`
- `/about/`
- `/careers/`
- `/contact/`
- `/process/`
- an unknown path, which must return the custom 404 page with HTTP 404

Then verify:

- canonical and Open Graph URLs use `https://coefficientindia.com/`;
- `https://coefficientindia.com/robots.txt` references the canonical sitemap;
- `https://coefficientindia.com/sitemap.xml` contains every public route;
- `llms.txt` and `llms-full.txt` are reachable;
- the appropriate security-header policy for the selected host is present;
- the browser console and network panel are clean;
- mobile navigation, email-copy buttons, reduced motion, keyboard focus, and the 404 route-repair interaction work.

## Audit status on August 11, 2026

- `coefficientindia.com` resolves to `198.38.87.235` and directly serves the redesigned site from Microsoft IIS/Plesk.
- All eight public routes return HTTP 200 and render the expected redesigned content.
- The uploaded Process page requests `/_astro/process.B4BxvE7S.css`, which returns HTTP 404 and causes a visible layout regression.
- Unknown paths correctly return HTTP 404, but show the generic Plesk error page instead of the site's custom 404 experience.
- Production `robots.txt` and `sitemap.xml` still reference `bluewave-revamp.vercel.app`.
- The deployed response does not include the security headers in `vercel.json`.
- `www.coefficientindia.com` redirects to the apex at the HTTP layer, but its certificate does not cover the `www` hostname, so normal browsers cannot safely reach that redirect.
- The Vercel alias serves the redesign but is also older than the current hardening revision.

The visible custom-domain launch is successful. Publishing the complete current `dist/` build and completing the host-level security, crawl-file, 404, and certificate steps remain necessary for production hardening.

## Rollback

If the company server deployment has a regression, restore the last known-good complete static build. On Vercel, promote the last known-good deployment from deployment history. Do not point DNS back and forth as a routine rollback mechanism; DNS changes are slower, can be cached, and can reintroduce certificate problems.
