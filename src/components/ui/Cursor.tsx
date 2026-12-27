import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useExperience, type CursorVariant } from '../../store/useExperience';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Soft glowing custom cursor.
 * - A small gold dot follows the pointer directly.
 * - A larger ring trails behind on a spring.
 * - Interactive elements enlarge the ring; `data-cursor="view"` turns it into
 *   a labelled "View" pebble.
 * Only mounts for devices with a fine pointer.
 */
export function Cursor() {
  const finePointer = useMediaQuery('(pointer: fine)');
  const variant = useExperience((s) => s.cursorVariant);
  const label = useExperience((s) => s.cursorLabel);
  const setCursor = useExperience((s) => s.setCursor);
  const resetCursor = useExperience((s) => s.resetCursor);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 240, damping: 26, mass: 0.55 });
  const ringY = useSpring(dotY, { stiffness: 240, damping: 26, mass: 0.55 });

  useEffect(() => {
    if (!finePointer) return;
    document.documentElement.classList.add('has-custom-cursor');

    let lastKey = '';
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      dotX.set(event.clientX);
      dotY.set(event.clientY);

      const target = (event.target as Element | null)?.closest<HTMLElement>(
        'a, button, [role="button"], input, textarea, select, [data-cursor]',
      );
      const nextVariant = (target?.dataset.cursor as CursorVariant | undefined) ?? (target ? 'hover' : 'default');
      const nextLabel = target?.dataset.cursorLabel ?? '';
      const key = `${nextVariant}|${nextLabel}|${target?.tagName ?? ''}`;
      if (key !== lastKey) {
        lastKey = key;
        if (nextVariant === 'default') resetCursor();
        else setCursor(nextVariant, nextLabel);
      }
    };

    const onLeave = () => {
      dotX.set(-100);
      dotY.set(-100);
      lastKey = '';
      resetCursor();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [finePointer, dotX, dotY, setCursor, resetCursor]);

  if (!finePointer) return null;

  const isView = variant === 'view';
  const isHover = variant === 'hover';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] hidden lg:block">
      {/* Trailing ring / pebble */}
      <motion.div className="fixed left-0 top-0" style={{ x: ringX, y: ringY }}>
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color,box-shadow] duration-500 ease-silk ${
            isView
              ? 'h-[72px] w-[72px] border border-gold-light/60 bg-gold/95 shadow-[0_0_50px_rgba(201,166,107,0.45)]'
              : isHover
                ? 'h-[52px] w-[52px] border border-gold-light/70 bg-gold/10 shadow-[0_0_38px_rgba(201,166,107,0.28)]'
                : 'h-9 w-9 border border-gold-light/50 bg-transparent shadow-[0_0_26px_rgba(201,166,107,0.18)]'
          }`}
        >
          <span
            className={`font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-forest-950 transition-opacity duration-300 ${
              isView ? 'opacity-100 delay-150' : 'opacity-0'
            }`}
          >
            {label || 'ይመልከቱ'}
          </span>
        </div>
      </motion.div>

      {/* Core dot */}
      <motion.div className="fixed left-0 top-0" style={{ x: dotX, y: dotY }}>
        <div
          className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light shadow-[0_0_12px_rgba(227,200,148,0.95)] transition-opacity duration-300 ${
            isView ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </motion.div>
    </div>
  );
}
