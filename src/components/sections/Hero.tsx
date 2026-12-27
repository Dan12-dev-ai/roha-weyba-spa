import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useExperience } from '../../store/useExperience';
import { scrollToId } from '../../lib/scroll';
import { Magnetic } from '../ui/Magnetic';
import { SmartImage } from '../ui/SmartImage';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Home hero. A split editorial cover: Amharic copy on deep forest green and a
 * real photo of the Roha entrance, taken from the project folder's HEIC files.
 */
export function Hero() {
  const entered = useExperience((s) => s.entered);
  const reduced = useReducedMotion();

  const go = (event: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault();
    scrollToId(hash);
  };

  const lineParent = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.11, delayChildren: reduced ? 0 : 0.08 } },
  };
  const lineChild = {
    hidden: { y: reduced ? 0 : '108%', opacity: reduced ? 0 : 1 },
    show: {
      y: '0%',
      opacity: 1,
      transition: { duration: 1.2, ease: EASE },
    },
  };
  const fadeChild = {
    hidden: { opacity: 0, y: reduced ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 1.05, ease: EASE } },
  };

  return (
    <section
      id="home"
      aria-label="ሮሃ ዌይባ — መነሻ"
      className="relative w-full overflow-hidden bg-forest-950 text-ivory"
    >
      {/* Warm forest atmosphere behind the copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 8% 12%, rgba(39,84,69,0.6), transparent 52%), radial-gradient(ellipse at 30% 95%, rgba(201,166,107,0.14), transparent 50%), linear-gradient(150deg, #071511, #0b2019 60%, #071511)',
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1680px] grid-cols-1 lg:grid-cols-12">
        {/* Copy */}
        <div className="order-2 flex flex-col justify-center px-5 pb-12 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:order-1 lg:col-span-7 lg:px-12 lg:pb-28 lg:pt-32 xl:px-24">
          <motion.div
            className="max-w-[660px]"
            variants={lineParent}
            initial="hidden"
            animate={entered ? 'show' : 'hidden'}
          >
            <motion.p variants={fadeChild} className="eyebrow eyebrow-line text-gold-light/90">
              ሮሃ ዌይባ · ውበትና ጤና
            </motion.p>

            <h1 className="display-hero mt-5 text-[clamp(2.5rem,7.2vw,5.2rem)] text-ivory sm:mt-6 lg:mt-8 lg:text-[clamp(3.6rem,5.2vw,6.2rem)]">
              <span className="block overflow-hidden pb-[0.12em]">
                <motion.span variants={lineChild} className="block origin-left">
                  ውበትዎን
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.12em]">
                <motion.span variants={lineChild} className="block origin-left">
                  በሮሃ
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.16em]">
                <motion.span variants={lineChild} className="block origin-left">
                  <span className="text-gold-gradient">ይንከባከቡ።</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeChild}
              className="mt-4 max-w-[31rem] font-sans text-[14.5px] font-light leading-[1.9] text-ivory/75 sm:mt-6 sm:text-[16px]"
            >
የውበትና የጤና እንክብካቤ። በባሕላዊ የወይባ ጢስ፣ በማሳጅና በሳውና
              ለቆዳዎና ለሰውነትዎ እረፍት ይስጡ።
            </motion.p>

            <motion.div variants={fadeChild} className="mt-7 flex flex-col gap-3 xs:flex-row xs:items-center sm:mt-10 sm:gap-4">
              <Magnetic strength={0.18}>
                <a href="#contact" onClick={(e) => go(e, '#contact')} className="btn-primary w-full xs:w-auto">
                  <span>ቦታ ያስይዙ</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </Magnetic>
              <Magnetic strength={0.18}>
                <a href="#about" onClick={(e) => go(e, '#about')} className="btn-ghost w-full xs:w-auto">
                  <span>ስለ እኛ ይወቁ</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={1.4} />
                </a>
              </Magnetic>
            </motion.div>

            <motion.div
              variants={fadeChild}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-light text-ivory/50 sm:mt-10"
            >
              <span className="h-px w-8 bg-gold/50" aria-hidden="true" />
              <span>በቀጠሮ ብቻ</span>
              <span className="h-1 w-1 rounded-full bg-gold/50" aria-hidden="true" />
              <span>ውበት · ጤና · እረፍት</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Photograph of the real Roha entrance */}
        <div className="relative order-1 h-[42svh] min-h-[300px] w-full overflow-hidden sm:h-[52svh] lg:order-2 lg:col-span-5 lg:h-auto lg:min-h-[100svh]">
          <motion.div
            className="absolute inset-0"
            initial={reduced ? false : { scale: 1.09 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease: EASE }}
          >
            <SmartImage
              name="facade"
              alt="የሮሃ ዌይባ የእንግዳ መቀበያ ግቢ፣ በእንጨት የተሠራ ግድግዳና የሮሃ ማስታወቂያ ምልክት።"
              priority
              className="absolute inset-0 h-full w-full"
              imgClassName="object-[50%_42%] lg:object-[52%_45%]"
              sizes="(max-width: 1023px) 100vw, 42vw"
            />
          </motion.div>

          {/* Scrims: readable nav on phones, soft blend into the forest panel on desktop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-950/70 via-transparent to-forest-950/50 lg:bg-gradient-to-r lg:from-forest-950 lg:via-forest-950/10 lg:to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-forest-950/65 via-transparent to-transparent lg:block" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent lg:block" />

          {/* Small welcome plaque */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ delay: reduced ? 0 : 0.9, duration: 1, ease: EASE }}
            className="absolute bottom-5 right-5 hidden items-center gap-3 rounded-[2px] border border-ivory/15 bg-forest-950/60 px-4 py-3 backdrop-blur-md sm:flex lg:bottom-24 lg:right-10 xl:right-16"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-light tracking-[0.04em] text-ivory/80">
              እንኳን በደህና መጡ
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom meta strip (wide screens) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden border-t border-ivory/10 bg-forest-950/50 backdrop-blur-md lg:block">
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-12 py-4 font-sans text-[11px] font-light tracking-[0.06em] text-ivory/45 xl:px-24">
          <span>ሮሃ ዌይባ እና ስፓ · ባሕር ዳር</span>
          <span className="hidden xl:inline">ውበት ከጤና ይጀምራል</span>
          <span>በቀጠሮ ብቻ</span>
        </div>
      </div>
    </section>
  );
}
