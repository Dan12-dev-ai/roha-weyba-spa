import { ArrowUpRight } from 'lucide-react';
import { TREATMENTS } from '../../lib/data';
import { scrollToId } from '../../lib/scroll';
import { useExperience } from '../../store/useExperience';
import { Magnetic } from '../ui/Magnetic';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

/**
 * Treatments. An editorial menu where every row shows one of the real project
 * photos, expands into deep forest green on hover or keyboard focus, and sends
 * the chosen treatment to the reservation form on click.
 */
export function Treatments() {
  const setInterest = useExperience((s) => s.setInterest);

  function reserve(event: React.MouseEvent<HTMLAnchorElement>, name?: string) {
    event.preventDefault();
    if (name) setInterest(name);
    scrollToId('#contact');
  }

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-title"
      className="relative overflow-hidden bg-[#e7ddcc] py-24 text-forest-900 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 8% 8%, rgba(201,166,107,0.3), transparent 38%), radial-gradient(ellipse at 95% 90%, rgba(168,185,182,0.32), transparent 45%), linear-gradient(to bottom, #eae1d2, #e2d6c3)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27180%27 height=%27180%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.18%27/%3E%3C/svg%3E")',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12 xl:px-24">
        {/* Heading */}
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow eyebrow-line text-gold-deep">02 — ሕክምናዎች</p>
            <h2
              id="treatments-title"
              className="display-section mt-5 text-[clamp(2.3rem,4.8vw,4.8rem)] text-forest-900"
            >
              ለውበትዎና ለጤናዎ
              <br />
              <span className="text-gold-deep">የተዘጋጁ ሕክምናዎች።</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="max-w-sm font-sans text-[15px] font-light leading-[1.9] text-forest-900/65">
የወይባ ጢስ፣ ማሳጅ፣ ሞሮኮ፣ ሳውናና የእንክብካቤ ጥቅሎች።
              ሁሉም በቀጠሮ ይሰጣሉ።
            </p>
            <p className="mt-4 font-sans text-[12px] font-light tracking-[0.04em] text-forest-900/45">
              ሁሉም ዋጋዎች በኢትዮጵያ ብር ናቸው · ከ45 ደቂቃ እስከ 2 ሰዓት
            </p>
          </Reveal>
        </div>

        {/* Menu with real photos */}
        <div className="mt-12 border-t border-forest-900/15 sm:mt-16">
          {TREATMENTS.map((treatment, i) => (
            <Reveal key={treatment.id} delay={i * 0.05} y={22} duration={0.9}>
              <a
                href="#contact"
                onClick={(event) => reserve(event, treatment.name)}
                data-cursor="view"
                data-cursor-label="ቦታ ያስይዙ"
                aria-label={`${treatment.name}፣ ${treatment.duration}፣ ${treatment.price}። ቦታ ለማስያዝ ይጫኑ።`}
                className="group relative block overflow-hidden border-b border-forest-900/15 transition-colors duration-700 ease-silk hover:bg-forest-900 focus-visible:bg-forest-900"
              >
                {/* Growing gold spine */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-[2px] origin-bottom scale-y-0 bg-gradient-to-b from-gold-light to-gold-deep transition-transform duration-700 ease-silk group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />

                <div className="relative z-10 grid grid-cols-12 items-center gap-x-4 gap-y-4 px-2 py-6 sm:gap-x-6 sm:px-4 sm:py-7">
                  {/* Photo from the project folder */}
                  <div className="col-span-4 sm:col-span-2">
                    <div className="relative max-w-[150px] overflow-hidden rounded-t-[999px] rounded-b-[2px] border border-forest-900/10 shadow-[0_18px_35px_-22px_rgba(7,21,17,0.55)]">
                      <SmartImage
                        name={treatment.image}
                        alt=""
                        className="aspect-[4/5] w-full"
                        imgClassName="object-cover transition-transform duration-[1600ms] ease-silk group-hover:scale-105"
                        sizes="(max-width: 639px) 30vw, 150px"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 font-sans text-[10px] font-medium tracking-[0.16em] text-ivory/90" dir="ltr">
                        {treatment.index}
                      </span>
                    </div>
                  </div>

                  {/* Name, category, description, mobile meta */}
                  <div className="col-span-8 sm:col-span-5">
                    <p className="font-sans text-[11.5px] font-medium tracking-[0.06em] text-gold-deep transition-colors duration-500 group-hover:text-gold-light/85">
                      {treatment.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[1.45rem] font-semibold leading-[1.4] text-forest-900 transition-colors duration-500 group-hover:text-ivory sm:text-[1.75rem] xl:text-[2rem]">
                      {treatment.name}
                    </h3>
                    <p className="mt-2 font-sans text-[13px] font-light leading-[1.8] text-forest-900/65 transition-colors duration-500 group-hover:text-ivory/70 sm:text-[14px]">
                      {treatment.description}
                    </p>
                    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[12px] font-light text-forest-900/55 transition-colors duration-500 group-hover:text-ivory/65 sm:hidden">
                      <span>{treatment.duration}</span>
                      <span className="h-1 w-1 rounded-full bg-current opacity-50" aria-hidden="true" />
                      <span className="font-medium text-forest-900/80 group-hover:text-gold-light">{treatment.price}</span>
                    </p>
                  </div>

                  {/* Desktop meta */}
                  <div className="col-span-3 hidden sm:block">
                    <p className="font-sans text-[13px] font-light tracking-[0.03em] text-forest-900/55 transition-colors duration-500 group-hover:text-ivory/60">
                      {treatment.duration}
                    </p>
                    <p className="mt-1.5 font-serif text-[1.35rem] font-medium leading-[1.3] text-forest-900 transition-colors duration-500 group-hover:text-gold-light xl:text-[1.5rem]">
                      {treatment.price}
                    </p>
                  </div>

                  <div className="col-span-2 hidden justify-end sm:flex">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/20 text-forest-900 transition-all duration-500 group-hover:border-gold-light/60 group-hover:bg-gold group-hover:text-forest-950 sm:h-12 sm:w-12">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.4} />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Footnote + CTA */}
        <div className="mt-10 flex flex-col gap-7 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <Reveal>
            <p className="max-w-lg font-serif text-[1.25rem] font-normal leading-[1.7] text-forest-900/70 sm:text-[1.4rem]">
«ውበትዎን ለጊዜው ያስቀምጡ። እኛ እንከባክባለን።»
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic strength={0.18}>
              <a href="#contact" onClick={(event) => reserve(event)} className="btn-dark">
                <span>አገልግሎት ያስይዙ</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
