import { ABOUT_VALUES } from '../../lib/data';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

/**
 * About. Two real photos in arched frames sit beside the Roha story and three
 * short values. Every visible string is Amharic.
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-ivory text-forest-900"
    >
      {/* Warm paper washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 88% 12%, rgba(201,166,107,0.22), transparent 44%), radial-gradient(ellipse at 4% 88%, rgba(168,185,182,0.28), transparent 48%), linear-gradient(to bottom, #f6f1e8, #f1ebdf)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40 xl:px-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Photo pair */}
          <div className="relative mx-auto w-full max-w-[520px] pb-16 pr-10 sm:pr-16 lg:col-span-5 lg:max-w-none lg:pb-20 lg:pr-14">
            <Reveal y={30}>
              <div className="relative">
                <SmartImage
                  name="lounge"
                  alt="የሮሃ ዌይባ የውስጥ ማረፊያ ክፍል፣ በእንጨት የተሠሩ ወንበሮችና በእጅ የተሠራ ጠረጴዛ።"
                  className="arch-soft aspect-[4/5] w-[88%] shadow-[0_45px_90px_-45px_rgba(12,33,27,0.55)]"
                  imgClassName="object-[50%_58%]"
                  sizes="(max-width: 1023px) 85vw, 34vw"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[88%] rounded-t-[999px] ring-1 ring-inset ring-gold/30"
                />
                <span className="absolute left-5 top-6 rounded-full border border-ivory/25 bg-forest-950/50 px-4 py-2 font-sans text-[11px] font-light tracking-[0.05em] text-ivory/90 backdrop-blur-md sm:left-7 sm:top-8">
                  የውስጥ ማረፊያ
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.18} y={34} className="absolute bottom-0 right-0 w-[46%] sm:w-[44%]">
              <div className="relative">
                <SmartImage
                  name="detail"
                  alt="የሮሃ ዌይባ የእንጨት ግድግዳ፣ ምቹ ወንበሮችና የቤቱ ማስታወቂያ ምልክት።"
                  className="aspect-[3/4] border-[6px] border-ivory-soft shadow-[0_35px_70px_-35px_rgba(12,33,27,0.55)] sm:border-8"
                  imgClassName="object-[54%_52%]"
                  sizes="(max-width: 1023px) 42vw, 17vw"
                />
              </div>
            </Reveal>
          </div>

          {/* Story */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="eyebrow eyebrow-line text-gold-deep">01 — ስለ እኛ</p>
              <h2
                id="about-title"
                className="display-section mt-6 text-[clamp(2.4rem,5vw,4.6rem)] text-forest-900"
              >
                ለውበትዎ
                <br />
                <span className="text-gold-deep">ጊዜ እንሰጣለን።</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-7 space-y-5 font-sans text-[15px] font-light leading-[1.95] text-forest-900/70 sm:text-[16px]">
                <p>
                  ሮሃ ዌይባ እና ስፓ በባሕር ዳር፣ ዲፖ የሚገኝ የውበትና የጤና ማዕከል ነው።
                </p>
                <p>
                  በባሕላዊ የወይባ ጢስ፣ በማሳጅና በሳውና ቆዳዎን እናንጻለን፣ ሰውነትዎንም
                  እናረጋጋለን። እያንዳንዱ እረፍት ከእርስዎ ፍላጎት ይጀምራል።
                </p>
              </div>
            </Reveal>

            {/* Three quiet values */}
            <div className="mt-10 grid gap-0 border-t border-forest-900/12 sm:grid-cols-3">
              {ABOUT_VALUES.map((value, i) => (
                <Reveal key={value.title} delay={0.1 + i * 0.08} y={22} className="border-b border-forest-900/10 py-6 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
                  <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-gold-deep" dir="ltr">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2.5 font-serif text-[1.35rem] font-semibold leading-[1.4] text-forest-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 font-sans text-[13px] font-light leading-[1.8] text-forest-900/60">
                    {value.body}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <figure className="relative mt-9 overflow-hidden rounded-[2px] bg-forest-900 px-6 py-7 text-ivory sm:px-8 sm:py-8">
                <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-gold-light to-gold-deep" />
                <blockquote className="font-serif text-[1.35rem] font-normal leading-[1.65] text-ivory/90 sm:text-[1.55rem]">
                  «እዚህ ምንም አይጠበቅብዎትም። ብቻ ይምጡ።»
                </blockquote>
                <figcaption className="mt-3 font-sans text-[12px] font-light tracking-[0.05em] text-gold-light/75">
                  — የሮሃ ቤተሰብ
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
