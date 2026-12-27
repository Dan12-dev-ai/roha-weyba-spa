import { useMediaQuery } from './useMediaQuery';

/** Reactive `prefers-reduced-motion` flag. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
