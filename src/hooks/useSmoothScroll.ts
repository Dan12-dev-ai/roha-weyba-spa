import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { setLenis, prefersReducedMotion } from '../lib/scroll';

/**
 * Sets up Lenis once, drives it from GSAP's ticker so ScrollTrigger and smooth
 * scrolling share a single clock, and pauses it while the intro or mobile menu
 * is open. Reduced-motion users keep native scrolling and no ticker work.
 */
export function useSmoothScroll(enabled: boolean, paused: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    setLenis(lenis);

    // Keep GSAP ScrollTrigger in sync with Lenis' virtual scroll position.
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (enabled && !paused) {
      lenis.start();
      // Layout and pinned sections settle once the preloader has lifted.
      const raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 450);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }

    lenis.stop();
  }, [enabled, paused]);

  // Fonts change metrics after first paint; refresh pinned section distances.
  useEffect(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);
}
