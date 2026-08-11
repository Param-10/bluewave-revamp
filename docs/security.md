# Security Posture and Public-Launch Review

Last reviewed: August 11, 2026

## Application boundary

The project is a static Astro website. It has no server runtime, API routes, authentication, sessions, database, file uploads, form-processing endpoint, payment flow, analytics SDK, customer-data storage, service worker, cross-window messaging, or browser storage.

The browser receives repository-controlled copy and static assets. The only outbound user actions are `mailto:` links, which hand off to the visitor's mail client.

## Review scope

The public-launch review covered:

- tracked and ignored-file rules;
- current source and generated output;
- browser input-to-output paths and raw HTML usage;
- client storage, navigation, messaging, and third-party scripts;
- dependency identity, versions, lockfile integrity, install scripts, licenses, and advisories;
- local and deployed route behavior;
- response headers, DNS, TLS, canonical metadata, robots, sitemap, and AI-readable crawl files;
- responsive, keyboard, reduced-motion, clipboard, and 404 interactions.

## Implemented hardening

- Upgraded to Astro 7.2 and Vite 8, beyond the reported vulnerable Astro/Vite ranges.
- Migrated to Tailwind CSS 4 and its first-party Vite plugin.
- Updated the direct and transitive dependency graph until both full and production-only npm audits reported zero vulnerabilities.
- Replaced runtime CDN execution with lockfile-pinned, locally bundled Lenis and GSAP packages.
- Replaced the reusable CTA's raw HTML rendering with escaped text plus controlled line breaks.
- Escaped `<` in JSON-LD serialization before inserting the trusted structured-data payload.
- Added an enforced Vercel Content Security Policy and defense-in-depth response headers.
- Added a canonical `www`-to-apex redirect for Vercel.
- Added `SECURITY.md` with a private vulnerability-reporting route.
- Marked the custom 404 page `noindex, nofollow`.
- Excluded ignored review artifacts from TypeScript diagnostics and generated deployment output.
- Kept local environment files, build output, screenshots, and review artifacts ignored by Git.

## Source-to-sink findings

### Resolved: reusable CTA raw HTML

- Source: repository-controlled CTA title strings.
- Sink: `set:html` in `CTASection.astro`.
- Risk: a future untrusted title could have become markup or script-capable HTML.
- Mitigation: split only on the supported `<br>` token and render every line as escaped text.

### Accepted: JSON-LD insertion

- Source: trusted `siteMeta` data committed in the repository.
- Sink: an inline `application/ld+json` script.
- Risk: future content containing a closing script token could break out of the JSON block.
- Mitigation: serialize with `JSON.stringify` and escape every `<` before insertion. Do not connect this sink to URL parameters, remote content, or user input.

### Accepted: inline styling and structured data in CSP

The enforced policy allows inline scripts and styles because the static output contains JSON-LD, inline component scripts, dynamic style attributes, and interactive visual state. This is weaker than a nonce- or hash-only policy, but the site has no attacker-controlled content source and the general raw-HTML sink was removed. Revisit the policy if a CMS, forms, remote content, or user input is ever introduced.

## Dependency and supply-chain result

- Full dependency audit: 0 known vulnerabilities.
- Production-only dependency audit: 0 known vulnerabilities.
- Runtime packages are resolved from the npm registry with lockfile integrity hashes.
- Lenis has no dependencies or install script and uses the MIT license.
- GSAP has no dependencies or install script and uses its published no-charge standard license.
- Install scripts are limited to expected platform tooling such as esbuild and optional macOS file watching.

Run `npm ci` for reproducible installs. Review lockfile changes and rerun `npm audit` for every dependency update.

## Secrets result

No credential files are tracked. `.env` and `.env.*` are ignored while a safe `.env.example` remains allowlisted if one is ever needed. The application does not require deployment secrets or public client environment variables.

Current-tree, generated-output, and Git-history scans use secret-pattern matching without printing candidate values. If a real secret is ever discovered, remove it from active use and rotate or revoke it; deleting it from the current tree is not enough to remove it from repository history.

## Hosting and domain findings

The public-domain launch is verified: `https://coefficientindia.com/` resolves to `198.38.87.235` and serves the redesigned Astro site from Microsoft IIS/Plesk. It returns the page directly rather than redirecting to Vercel.

The currently uploaded build predates this hardening revision:

- the response exposes IIS/Plesk technology headers and does not include the policy in `vercel.json`;
- the site still loads Lenis and GSAP from the pinned jsDelivr resources;
- the Process-page scoped stylesheet returns HTTP 404;
- unknown paths use the generic Plesk error document;
- production crawl files still reference the Vercel alias;
- `www.coefficientindia.com` redirects to the apex at the HTTP layer but fails certificate hostname validation before a normal browser can follow it.

Publish the complete current `dist/` directory to avoid mismatched content-hashed assets. If IIS/Plesk remains the production host, configure equivalent security headers and the custom error document there because `vercel.json` only applies on Vercel. Provision a certificate for both hostnames and repeat the response review afterward.

## Security maintenance checklist

Before each public release:

1. Run `npm ci`, `npm run check`, `npm run build`, and `npm audit` on a supported Node version.
2. Review new dependencies, install scripts, license changes, and the lockfile diff.
3. Scan tracked files, generated output, and Git history for secret candidates without printing values.
4. Exercise all routes and interactive controls in a browser at mobile and desktop widths.
5. Verify DNS, TLS, canonical metadata, crawl files, redirects, and security headers on both apex and `www` hostnames.
6. Keep the site static unless a separate threat model and server-side security design are approved.
