import type Lenis from 'lenis';

/**
 * Small module-level bridge so nav links, footer links and CTAs can request a
 * smooth scroll without prop-drilling the Lenis instance through the tree.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Scroll to an in-page anchor (e.g. "#reserve"). */
export function scrollToId(hash: string) {
  if (!hash.startsWith('#')) return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, {
      offset: 0,
      duration: 1.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}
