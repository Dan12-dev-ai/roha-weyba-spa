import { ArrowUp } from 'lucide-react';
import { CONTACT, NAV_ITEMS } from '../../lib/data';
import { prefersReducedMotion, scrollToId } from '../../lib/scroll';
import { LogoMark } from '../ui/Logo';

export function Footer() {
  function goTop(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (prefersReducedMotion()) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    scrollToId('#home');
  }

  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-forest-950">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 0%, rgba(39,84,69,0.5), transparent 55%), linear-gradient(to bottom, rgba(7,21,17,0), rgba(7,21,17,0.85))',
        }}
      />

      <div className="relative mx-auto max-w-[1680px] px-5 pb-24 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-8">
        <div className="grid gap-12 border-b border-ivory/[0.08] pb-14 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-4">
              <LogoMark className="h-12 w-12" />
              <div>
                <p className="font-serif text-[1.9rem] font-semibold leading-[1.2] tracking-[0.03em] text-ivory">ሮሃ ዌይባ</p>
                <p className="mt-1.5 font-sans text-[11px] font-medium tracking-[0.16em] text-ivory/50">ዌይባ እና ስፓ · ባሕር ዳር</p>
              </div>
            </div>
            <p className="mt-6 max-w-xs font-serif text-[1.2rem] font-normal leading-[1.75] text-ivory/65">
በሮሃ ዌይባ ውበትንና ጤናን በባሕላዊ እንክብካቤ ያገኛሉ።
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="የግርጌ ምናሌ" className="md:col-span-2 md:col-start-6">
            <p className="eyebrow text-ivory/40">ይጎብኙ</p>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(item.href);
                    }}
                    className="link-quiet font-sans text-[13px] font-light tracking-[0.03em] text-ivory/65 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/40">ያግኙን</p>
            <address className="mt-5 space-y-1 font-sans text-[13px] font-light not-italic leading-[1.85] tracking-[0.02em] text-ivory/65">
              {CONTACT.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 space-y-1.5">
              <a href={CONTACT.phoneHref} className="block font-sans text-[13px] font-light tracking-[0.03em] text-ivory/80 transition-colors hover:text-gold-light" dir="ltr">
                {CONTACT.phone}
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="md:col-span-2">
            <p className="eyebrow text-ivory/40">የሥራ ሰዓት</p>
            <div className="mt-5 space-y-1 font-sans text-[13px] font-light leading-[1.85] tracking-[0.02em] text-ivory/65">
              {CONTACT.hours.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <a
              href="#home"
              onClick={goTop}
              aria-label="ወደ ላይ ይመለሱ"
              className="mt-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/65 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:text-gold-light"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.4} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 font-sans text-[11.5px] font-light tracking-[0.04em] text-ivory/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ሮሃ ዌይባ። መብቱ በሕግ የተጠበቀ ነው።</p>
          <p>ውበት ከጤና ይጀምራል።</p>
        </div>
      </div>

      {/* Oversized wordmark, softly cropped at the base */}
      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p className="translate-y-[10%] bg-gradient-to-b from-ivory/[0.13] to-ivory/[0.01] bg-clip-text text-center font-serif text-[30vw] font-semibold leading-[1.05] text-transparent">
          ሮሃ
        </p>
      </div>
    </footer>
  );
}
