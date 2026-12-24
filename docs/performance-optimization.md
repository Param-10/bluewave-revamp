# Scrolling & Animation Performance Optimization

## Summary

The original pass optimized the liquid-glass atmosphere and interaction layer without changing homepage content, navigation layout, footer layout, or routes. The later August 2026 public-launch hardening updated build dependencies and moved Lenis/GSAP from public CDN delivery into the local application bundle.

Touched runtime areas:

- `src/components/AtmosphericBackground.astro`
- `src/layouts/BaseLayout.astro`
- `src/styles/global.css`

## Research Corrections

- `requestAnimationFrame` batches visual writes before paint, but it is not a real scroll throttle by itself. MDN notes scroll events and rAF callbacks can fire at the same rate, so scroll work still needs a timer gate or debounce.
- Smooth animation should favor `transform` and `opacity`; large filters, backdrop blur, canvas redraws, and animated gradient layers need tighter budgets.
- CSS containment can limit layout and paint work when applied carefully to isolated visual layers.
- Passive event listeners keep scroll and pointer pipelines non-blocking when the handler never calls `preventDefault()`.

References:

- MDN: `Document: scroll event` - https://developer.mozilla.org/en-US/docs/Web/API/Document/scroll_event
- MDN: `requestAnimationFrame()` - https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
- MDN: `contain` - https://developer.mozilla.org/en-US/docs/Web/CSS/contain
- MDN: Optimizing canvas - https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- web.dev: High-performance CSS animations - https://web.dev/articles/animations-guide
- web.dev: Optimize INP - https://web.dev/articles/optimize-inp
- WICG: Passive event listener explainer - https://github.com/WICG/EventListenerOptions/blob/gh-pages/explainer.md

## Root Causes

1. Canvas particle links used an all-pairs scan, which scales poorly at the desktop particle count.
2. Scroll handling updated CSS variables too often.
3. Background layers kept running at full visual quality during active scroll.
4. Liquid-glass pointer handling read `getBoundingClientRect()` on every pointer move.
5. Several glass and atmosphere layers used high blur and saturation values.
6. Canvas DPR was capped at `2`, which was more detail than the soft particle layer needed.
7. Paint containment was too narrow for the number of fixed and translucent layers.

## Implemented Fixes

- Added a real scroll quality mode:
  - CSS variable writes are gated to roughly every `56ms`.
  - `is-scrolling` turns on during scroll and idles off after roughly `220ms`.
  - Expensive background CSS animations pause while scrolling.
  - Particle links and pointer gravity are skipped while scrolling.
- Replaced the particle all-pairs link pass with a spatial grid:
  - Grid cell size matches the link distance.
  - Each particle checks only nearby cells.
  - Links are capped at two per particle.
  - Links are disabled on coarse pointers and reduced motion.
- Lowered canvas work:
  - Desktop DPR caps at `1.5`.
  - Coarse/mobile pointer DPR caps at `1`.
  - Particle alpha is reduced while scrolling.
- Optimized liquid-glass pointer tracking:
  - Bounds are cached on pointer entry/first move.
  - CSS variable writes are batched in `requestAnimationFrame`.
  - Cached bounds are invalidated on scroll and resize.
- Reduced heavy filters and added containment:
  - Main glass blur reduced from `blur(32px) saturate(1.46)` to `blur(22px) saturate(1.24)`.
  - Atmosphere blob/ribbon/current blur values were reduced.
  - Paint containment was added to isolated atmosphere and glass layers.

## Verification

Commands:

- `npm run build`
- `npx astro check`

Browser checks were run at desktop, laptop, mobile, and reduced-motion settings. Captured evidence lives in `artifacts/performance-optimization-pass/` and is ignored by git.

Runtime results:

- Desktop canvas/css DPR ratio: `1.5`.
- Mobile canvas/css DPR ratio: `1`.
- Scroll state toggled from idle to scrolling and back to idle.
- Reduced motion blanked the particle canvas and hid particle opacity.
- No horizontal overflow was detected on desktop, laptop, or mobile.
- No console warnings or errors were captured by browser automation.

Current build requirement: Node.js 22.23.4 or newer. The August 2026 verification used Node.js 24.14 and completed with a clean build, clean Astro diagnostics, and a clean dependency audit.
