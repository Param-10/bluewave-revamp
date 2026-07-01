# Deployment Guide (Vercel)

## Deployment model
- Host: Vercel
- Production URL: `https://bluewave-revamp.vercel.app/`
- Output: static Astro build in `dist/`
- GitHub Pages deployment is not actively used, but fallback configuration exists in `astro.config.mjs` to support build testing or repository preview.

## Build behavior
- Vercel installs dependencies and runs the configured Astro build.
- `astro.config.mjs` detects Vercel with `process.env.VERCEL === '1'`.
- Vercel builds use:
  - `site: https://bluewave-revamp.vercel.app`
  - `base: /`

## Local verification before deployment
1. Install dependencies if needed:
   ```bash
   npm install
   ```
2. Run the static build:
   ```bash
   npm run build
   ```
3. Run Astro diagnostics:
   ```bash
   npx astro check
   ```
4. Preview locally when a browser check is needed:
   ```bash
   npm run preview
   ```

## Public crawl files
- `public/robots.txt` should reference `https://bluewave-revamp.vercel.app/sitemap.xml`.
- `public/sitemap.xml` should use `https://bluewave-revamp.vercel.app/` route URLs.
- Update both files if the production host or route list changes.

## If deployment fails
- Check the Vercel build log for dependency install errors, Astro diagnostics, or static asset path issues.
- Confirm Vercel build environment sets `VERCEL=1`.
- Re-run `npm run build` locally to separate project build failures from platform-specific failures.
