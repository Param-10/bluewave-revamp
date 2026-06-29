type LenisInstance = {
  raf: (time: number) => void;
  scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void;
  resize: () => void;
  destroy: () => void;
};

type LenisConstructor = new (options?: Record<string, unknown>) => LenisInstance;

type GsapInstance = {
  set: (target: unknown, vars: Record<string, unknown>) => void;
  to: (target: unknown, vars: Record<string, unknown>) => unknown;
  ticker: {
    add: (callback: (time: number) => void) => void;
    remove: (callback: (time: number) => void) => void;
    lagSmoothing: (threshold: number) => void;
  };
};

type ScrollWindow = Window & {
  Lenis?: LenisConstructor;
  gsap?: GsapInstance;
  __coefficientScroll?: {
    destroy: () => void;
    lenis: LenisInstance;
  };
};

const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const getScrollWindow = () => window as ScrollWindow;

const getRevealTargets = () =>
  Array.from(
    document.querySelectorAll(
      '.page-hero .grid, .liquid-panel:not([data-no-reveal]), .liquid-cta:not([data-no-reveal])'
    )
  ).filter((target): target is HTMLElement => target instanceof HTMLElement);

const clearInlineMotion = (gsap: GsapInstance | undefined) => {
  const targets = getRevealTargets();
  if (gsap) {
    gsap.set(targets, { clearProps: 'all' });
  }
};

const destroyScrollExperience = () => {
  const scrollWindow = getScrollWindow();
  const current = scrollWindow.__coefficientScroll;

  current?.destroy();
  scrollWindow.__coefficientScroll = undefined;

  document.documentElement.classList.remove('scroll-enhanced');
  clearInlineMotion(scrollWindow.gsap);
};

const initScrollExperience = () => {
  const scrollWindow = getScrollWindow();
  const Lenis = scrollWindow.Lenis;
  const gsap = scrollWindow.gsap;

  if (
    reduceMotionQuery.matches ||
    scrollWindow.__coefficientScroll ||
    typeof Lenis !== 'function' ||
    !gsap
  ) {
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

  scrollWindow.__coefficientScroll = {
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

const initWhenReady = (attempt = 0) => {
  const scrollWindow = getScrollWindow();
  const enginesReady = scrollWindow.Lenis && scrollWindow.gsap;

  if (enginesReady) {
    initScrollExperience();
    return;
  }

  if (attempt < 40) {
    window.setTimeout(() => initWhenReady(attempt + 1), 50);
  }
};

if (document.readyState === 'complete') {
  initWhenReady();
} else {
  window.addEventListener('load', () => initWhenReady(), { once: true, passive: true });
}

reduceMotionQuery.addEventListener('change', (event) => {
  if (event.matches) {
    destroyScrollExperience();
  } else {
    initWhenReady();
  }
});
