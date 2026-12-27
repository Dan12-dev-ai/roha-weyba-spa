import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useExperience } from '../../store/useExperience';
import { prefersReducedMotion } from '../../lib/scroll';
import { LogoMark } from './Logo';

/**
 * Opening curtain. Runs for a short, fixed minimum so the page never flashes,
 * then lifts to reveal the hero. Reduced-motion users wait ~300ms.
 */
export function Preloader() {
  const setEntered = useExperience((s) => s.setEntered);
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const duration = reduced ? 280 : 1550;
    const hold = reduced ? 80 : 420;
    let raf = 0;
    let holdTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out quart gives a fast start and a luxurious settle at 100.
      const eased = 1 - Math.pow(1 - t, 4);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => setEntered(true), hold);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(holdTimer);
    };
  }, [setEntered]);

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { y: '-100%' }}
      transition={{ duration: reducedMotion ? 0.01 : 0.95, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[300] flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-forest-950"
      style={{
        backgroundImage: 'linear-gradient(to bottom, rgba(7,21,17,0.9), rgba(7,21,17,0.96)), url(/images/facade.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      role="status"
      aria-live="polite"
      aria-label={`ሮሃ ዌይባን በመክፈት ላይ፣ ${progress} በመቶ`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,21,17,0.55)_78%)]" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="mb-7 animate-soft-pulse">
          <LogoMark className="h-16 w-16" />
        </div>
        <p className="eyebrow text-gold/80">ውበትና ጤና · ባሕር ዳር</p>
        <h1 className="mt-5 font-serif text-[2.7rem] font-medium leading-[1.2] tracking-[0.04em] text-ivory sm:text-[4rem]">
          ሮሃ ዌይባ
        </h1>
        <p className="mt-2 font-sans text-[11px] font-medium tracking-[0.18em] text-ivory/55">ዌይባ እና ስፓ · ባሕር ዳር</p>

        <div className="mt-12 h-px w-56 overflow-hidden bg-ivory/12 sm:w-72">
          <div
            className="h-full bg-gradient-to-r from-gold-deep via-gold-light to-gold transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 flex w-56 items-center justify-between text-[11px] text-ivory/45 sm:w-72">
          <span>ለውበትዎ እየተዘጋጁ ነው</span>
          <span className="tabular-nums text-gold-light/85">{String(progress).padStart(2, '0')}</span>
        </div>
      </div>

      <div className="absolute inset-x-6 bottom-7 flex items-center justify-between text-[10px] text-ivory/35 sm:inset-x-10 sm:bottom-9 sm:text-[11px]">
        <span>ከ2019 ጀምሮ</span>
        <span className="hidden sm:inline">11°35′N · 37°23′E</span>
        <span>በቀጠሮ ብቻ</span>
      </div>
    </motion.div>
  );
}
