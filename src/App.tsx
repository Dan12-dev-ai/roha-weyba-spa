import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useExperience } from './store/useExperience';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Cursor } from './components/ui/Cursor';
import { Preloader } from './components/ui/Preloader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Manifesto } from './components/sections/Manifesto';
import { Treatments } from './components/sections/Treatments';
import { Contact } from './components/sections/Contact';
import { BookingBar } from './components/ui/BookingBar';

export default function App() {
  const entered = useExperience((s) => s.entered);
  const menuOpen = useExperience((s) => s.menuOpen);

  useSmoothScroll(entered, menuOpen);

  // Lock native scroll during the intro and while the mobile menu is open.
  useEffect(() => {
    const locked = !entered || menuOpen;
    const previous = document.body.style.overflow;
    if (locked) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [entered, menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[400] -translate-y-24 rounded-full bg-ivory px-5 py-3 font-sans text-[12px] font-semibold tracking-[0.03em] text-forest-950 transition-transform duration-300 focus:translate-y-0"
      >
        ወደ ዋና ይዘት ይሂዱ
      </a>

      <Cursor />

      {/* Page-wide film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      <AnimatePresence>{!entered && <Preloader key="preloader" />}</AnimatePresence>

      <Navbar />

      <main id="main" className="relative">
        <Hero />
        <About />
        <Manifesto />
        <Treatments />
        <Contact />
      </main>

      <Footer />
      <BookingBar />
    </>
  );
}
