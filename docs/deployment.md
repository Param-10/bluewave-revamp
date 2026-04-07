# Deployment Guide (GitHub Pages)

## Deployment model
- Host: GitHub Pages
- CI/CD: GitHub Actions
- Workflow file: `.github/workflows/deploy.yml`

## Workflow behavior
- Triggered on push to `main` and manual `workflow_dispatch`.
- Build job:
  - checks out repository
  - sets up Node 20
  - runs `npm ci`
  - runs `npm run build`
  - uploads `dist/` as Pages artifact
- Deploy job:
  - deploys artifact using `actions/deploy-pages@v4`

## Required repository settings
1. In GitHub repository settings, open **Pages**.
2. Set source to **GitHub Actions**.
3. Ensure Actions have permission to deploy Pages (default with workflow permissions in file).

## Base path and URL configuration
- Astro config uses:
  - `site: https://param-10.github.io`
  - `base: /bluewave-revamp` in production mode
- Resulting production URL pattern:
  - `https://param-10.github.io/bluewave-revamp/`

## Manual verification after deployment
- Confirm homepage and all nav routes load under `/bluewave-revamp/`.
- Confirm static assets resolve correctly.
- Confirm `robots.txt` and `sitemap.xml` are reachable.

## If deployment fails
- Check Actions logs for:
  - dependency install errors
  - build-time Astro errors
  - Pages artifact upload/deploy permission issues
- Re-run workflow after fixing the root issue.
