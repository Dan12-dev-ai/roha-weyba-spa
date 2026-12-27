import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { CONTACT, NAV_ITEMS } from '../../lib/data';
import { scrollToId } from '../../lib/scroll';
import { useExperience } from '../../store/useExperience';
import { Logo } from '../ui/Logo';
import { Magnetic } from '../ui/Magnetic';

// Every section is observed so the active marker always matches what is on screen.
const SECTION_IDS = ['home', 'about', 'treatments', 'contact'];

function useActiveSection() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // A thin band in the middle of the viewport decides the current section.
      { rootMargin: '-40% 0px -52% 0px', threshold: 0 },
    );

    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();
  const menuOpen = useExperience((s) => s.menuOpen);
  const setMenuOpen = useExperience((s) => s.setMenuOpen);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: move focus in, keep Tab inside the dialog, close on Escape,
  // and hand focus back to the trigger when the menu closes.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((node) => node.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      (previous && previous !== document.body ? previous : triggerRef.current)?.focus?.({ preventScroll: true });
    };
  }, [menuOpen, setMenuOpen]);

  // Never leave the body locked if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [setMenuOpen]);

  function handleNav(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    const wasOpen = menuOpen;
    setMenuOpen(false);
    window.setTimeout(() => scrollToId(href), wasOpen ? 520 : 0);
  }

  const reserve = (event: React.MouseEvent<HTMLAnchorElement>) => handleNav(event, '#contact');

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] h-[74px] border-b backdrop-blur-xl transition-[background-color,border-color] duration-700 ease-silk sm:h-[84px] ${
          scrolled
            ? 'border-ivory/[0.08] bg-forest-950/[0.9]'
            : 'border-ivory/[0.06] bg-forest-950/55'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1680px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            aria-label="ሮሃ ዌይባ — ወደ መነሻ ይመለሱ"
            className="relative z-10 shrink-0"
          >
            <Logo />
          </a>

          {/* Desktop navigation */}
          <nav aria-label="ዋና ምናሌ" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex xl:gap-12">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  data-active={isActive}
                  aria-current={isActive ? 'true' : undefined}
                  className={`link-quiet font-sans text-[13px] font-medium tracking-[0.04em] transition-colors duration-500 ${
                    isActive ? 'text-gold-light' : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="relative z-10 flex items-center gap-3 sm:gap-5">
            <a
              href={CONTACT.phoneHref}
              className="link-quiet hidden font-sans text-[12px] font-medium tracking-[0.04em] text-ivory/70 transition-colors hover:text-ivory xl:inline-block"
              dir="ltr"
            >
              {CONTACT.phone}
            </a>
            <Magnetic strength={0.2} className="hidden sm:inline-flex">
              <a
                href="#contact"
                onClick={reserve}
                className="group inline-flex items-center gap-2 rounded-full border border-gold/45 px-5 py-2.5 font-sans text-[12px] font-semibold tracking-[0.03em] text-gold-light transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-forest-950"
              >
                ቦታ ያስይዙ
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            {/* Mobile menu trigger */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="ምናሌ ይክፈቱ"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="group flex items-center gap-2.5 rounded-full border border-ivory/20 px-4 py-2.5 font-sans text-[12px] font-medium tracking-[0.04em] text-ivory transition-colors hover:border-gold/60 hover:text-gold-light lg:hidden"
            >
              <span className="flex flex-col gap-[5px]" aria-hidden="true">
                <span className="block h-px w-4 bg-current transition-transform duration-500 group-hover:translate-x-0.5" />
                <span className="block h-px w-4 bg-current transition-transform duration-500 group-hover:-translate-x-0.5" />
              </span>
              ምናሌ
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="የጣቢያ ምናሌ"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[150] flex h-[100svh] flex-col overflow-y-auto bg-forest-950 lg:hidden"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse at 80% 10%, rgba(201,166,107,0.22), transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(39,84,69,0.55), transparent 60%)',
              }}
            />
            <div className="relative flex h-[84px] shrink-0 items-center justify-between px-5 sm:h-[92px] sm:px-8">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="ምናሌ ይዝጉ"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold-light"
              >
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </div>

            <nav aria-label="የሞባይል ምናሌ" className="relative flex flex-1 flex-col justify-center px-6 pb-8 sm:px-10">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 38, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ delay: 0.16 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-ivory/[0.08]"
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className="group flex items-center justify-between py-5 sm:py-6"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-gold/70">
                        0{i + 1}
                      </span>
                      <span className="font-serif text-[2.1rem] font-medium leading-[1.3] text-ivory transition-colors duration-500 group-hover:text-gold-light sm:text-[2.8rem]">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-ivory/35 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-light" strokeWidth={1.2} />
                  </a>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.42, duration: 0.7 }}
              className="relative shrink-0 border-t border-ivory/10 px-6 pb-8 pt-6 sm:px-10"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1.5">
                  <p className="eyebrow text-gold/75">ቀጠሮዎች</p>
                  <a href={CONTACT.phoneHref} className="block font-serif text-2xl text-ivory" dir="ltr">
                    {CONTACT.phone}
                  </a>
                </div>
                <a href="#contact" onClick={reserve} className="btn-primary w-full sm:w-auto">
                  <span>ቦታ ያስይዙ</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
