import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Phone } from 'lucide-react';
import { CONTACT } from '../../lib/data';
import { scrollToId } from '../../lib/scroll';
import { useExperience } from '../../store/useExperience';

/**
 * Mobile booking bar. It slides in after the hero, stays out of the way of the
 * mobile menu and the reservation section, and hides on larger screens where
 * the header CTA is always visible.
 */
export function BookingBar() {
  const entered = useExperience((s) => s.entered);
  const menuOpen = useExperience((s) => s.menuOpen);
  const reduced = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const node = document.getElementById('contact');
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { threshold: 0.06 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const show = entered && pastHero && !menuOpen && !contactInView;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduced ? false : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduced ? undefined : { y: 90, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[95] border-t border-gold/20 bg-forest-950/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-lg items-center gap-3">
            <a
              href={CONTACT.phoneHref}
              aria-label={`ይደውሉልን ${CONTACT.phone}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/20 text-gold-light transition-colors hover:border-gold"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <p className="min-w-0 flex-1 font-sans text-[11.5px] font-light leading-[1.5] text-ivory/60">
              ውበትዎን ይንከባከቡ
              <span className="block font-medium text-ivory/85">በቀጠሮ ብቻ</span>
            </p>
            <button
              type="button"
              onClick={() => scrollToId('#contact')}
              className="btn-primary shrink-0 !px-5 !py-3"
            >
              <span>ቦታ ያስይዙ</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
