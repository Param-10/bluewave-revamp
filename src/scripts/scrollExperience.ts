import Lenis from 'lenis';
import { gsap } from 'gsap';

type ScrollState = {
  destroy: () => void;
  lenis: Lenis;
};

const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
let currentScroll: ScrollState | undefined;

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const getRevealTargets = () =>
  Array.from(
    document.querySelectorAll(
      '.page-hero .grid, .liquid-panel:not([data-no-reveal]), .liquid-cta:not([data-no-reveal])'
    )
  ).filter((target): target is HTMLElement => target instanceof HTMLElement);

const clearInlineMotion = () => {
  gsap.set(getRevealTargets(), { clearProps: 'all' });
};

const destroyScrollExperience = () => {
  currentScroll?.destroy();
  currentScroll = undefined;

  document.documentElement.classList.remove('scroll-enhanced');
  clearInlineMotion();
};

const initScrollExperience = () => {
  if (reduceMotionQuery.matches || currentScroll) {
    return;
  }

  const finePointer = finePointerQuery.matches;
  const revealTargets = getRevealTargets();
  const events = new AbortController();
  let revealObserver: IntersectionObserver | null = null;
  let resizeFrame = 0;

  document.documentElement.classList.add('scroll-enhanced');
  gsap.ticker.lagSmoothing(0);

  const lenis = new Lenis({
    lerp: finePointer ? 0.11 : 0.18,
    wheelMultiplier: finePointer ? 0.88 : 1,
    touchMultiplier: 1,
    smoothWheel: finePointer,
    syncTouch: false,
    autoRaf: false,
    anchors: false,
    gestureOrientation: 'vertical',
  });

  const renderLenis = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(renderLenis);

  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    gsap.set(revealTargets, {
      autoAlpha: 0,
      y: 22,
      scale: 0.99,
      force3D: true,
      willChange: 'transform, opacity',
    });

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          observer.unobserve(entry.target);
          gsap.to(entry.target, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            ease: 'power3.out',
            overwrite: true,
            clearProps: 'transform,opacity,visibility,willChange',
          });
        });
      },
      {
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.08,
      },
    );

    revealObserver = observer;
    revealTargets.forEach((target) => observer.observe(target));
  }

  const handleAnchorClick = (event: MouseEvent) => {
    const targetElement = event.target instanceof Element ? event.target : null;
    const link = targetElement?.closest('a[href^="#"]');
    if (!(link instanceof HTMLAnchorElement)) return;

    const hash = link.hash;
    if (!hash || hash === '#') return;

    const target = document.querySelector(hash);
    if (!(target instanceof HTMLElement)) return;

    event.preventDefault();
    lenis.scrollTo(target, {
      offset: -110,
      duration: 0.92,
      easing: easeOutExpo,
      lock: true,
    });
    window.history.pushState(null, '', hash);
  };

  const scheduleResize = () => {
    if (resizeFrame) return;

    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      lenis.resize();
    });
  };

  document.addEventListener('click', handleAnchorClick, { signal: events.signal });
  window.addEventListener('pageshow', scheduleResize, { passive: true, signal: events.signal });
  window.addEventListener('resize', scheduleResize, { passive: true, signal: events.signal });

  currentScroll = {
    lenis,
    destroy: () => {
      events.abort();
      revealObserver?.disconnect();
      if (resizeFrame) {
        window.cancelAnimationFrame(resizeFrame);
      }
      gsap.ticker.remove(renderLenis);
      lenis.destroy();
    },
  };
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initScrollExperience, { once: true, passive: true });
} else {
  initScrollExperience();
}

reduceMotionQuery.addEventListener('change', (event) => {
  if (event.matches) {
    destroyScrollExperience();
  } else {
    initScrollExperience();
  }
});
