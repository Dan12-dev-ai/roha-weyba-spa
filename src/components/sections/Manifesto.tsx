import { ArrowUpRight } from 'lucide-react';
import { MANIFESTO } from '../../lib/data';
import { scrollToId } from '../../lib/scroll';
import { Reveal } from '../ui/Reveal';

/**
 * Manifesto interlude. One line states the whole idea of the site — beauty
 * begins with health — between the light About section and the treatment menu.
 */
export function Manifesto() {
  return (
    <section
      aria-labelledby="manifesto-title"
      className="relative overflow-hidden bg-forest-950 py-28 text-ivory sm:py-36 lg:py-44"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 30%, rgba(39,84,69,0.55), transparent 58%), radial-gradient(ellipse at 50% 110%, rgba(201,166,107,0.16), transparent 55%), linear-gradient(to bottom, #071511, #0a1d18 55%, #071511)',
        }}
      />

      {/* Fine gold arches behind the statement */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[min(82vw,780px)] -translate-x-1/2 -translate-y-1/2 rounded-t-[999px] border border-gold/[0.09]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[108%] w-[min(68vw,620px)] -translate-x-1/2 -translate-y-1/2 rounded-t-[999px] border border-gold/[0.07]"
      />

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12 xl:px-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <p className="eyebrow eyebrow-line justify-center text-gold-light/85">{MANIFESTO.eyebrow}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              id="manifesto-title"
              className="display-section mt-7 text-[clamp(2.7rem,7.4vw,6.4rem)] leading-[1.22] text-ivory"
            >
              {MANIFESTO.title}
              <br />
              <span className="text-gold-gradient">{MANIFESTO.titleAccent}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <span aria-hidden="true" className="mx-auto mt-9 block h-px w-16 bg-gold/45" />
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-8 max-w-xl font-sans text-[15px] font-light leading-[1.95] text-ivory/70 sm:text-[16.5px]">
              {MANIFESTO.body}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <a
              href="#treatments"
              onClick={(event) => {
                event.preventDefault();
                scrollToId('#treatments');
              }}
              className="link-quiet mt-10 inline-flex items-center gap-2 font-sans text-[13px] font-medium tracking-[0.04em] text-gold-light transition-colors hover:text-ivory"
            >
              <span>{MANIFESTO.cta}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
