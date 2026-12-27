import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import { CONTACT, GUEST_OPTIONS, SESSION_OPTIONS } from '../../lib/data';
import { useExperience } from '../../store/useExperience';
import { LogoMark } from '../ui/Logo';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

const EASE = [0.22, 1, 0.36, 1] as const;

interface FormState {
  name: string;
  email: string;
  phone: string;
  dateDay: string;
  dateMonth: string;
  dateYear: string;
  session: string;
  guests: string;
  message: string;
  company: string; // honeypot — must stay empty
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  dateDay: '',
  dateMonth: '',
  dateYear: '',
  session: SESSION_OPTIONS[0],
  guests: GUEST_OPTIONS[1],
  message: '',
  company: '',
};

// Amharic month names from Intl, so they match the confirmation date.
const MONTH_NAMES = Array.from({ length: 12 }, (_, i) =>
  new Intl.DateTimeFormat('am-ET', { month: 'long' }).format(new Date(2027, i, 1)),
);

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Formats an ISO date (YYYY-MM-DD) in Amharic without timezone drift. */
function prettyDate(value: string) {
  if (!value) return 'ቀን በኋላ ይወሰናል';
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return value;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('am-ET', { day: 'numeric', month: 'long', year: 'numeric' });
}

/* -------------------------------------------------------------------------- */
/*  Contact details rail                                                      */
/* -------------------------------------------------------------------------- */

function ContactDetail({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/25 text-gold-light/85">
        <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>
      <div>
        <p className="font-sans text-[11px] font-medium tracking-[0.08em] text-ivory/40">{label}</p>
        <div className="mt-1.5 font-sans text-[13.5px] font-light leading-[1.85] text-ivory/75">{children}</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Contact and reservation. Left: an invitation, direct details and one real
 * photo. Right: a validated form with Amharic labels and messages. If
 * VITE_RESERVATION_ENDPOINT is set the request is POSTed as JSON; otherwise the
 * form completes with a calm local confirmation for demonstration.
 */
export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const successRef = useRef<HTMLDivElement>(null);

  const interest = useExperience((s) => s.interest);
  const setInterest = useExperience((s) => s.setInterest);

  // A CTA elsewhere (e.g. a treatment row) can preselect a session.
  useEffect(() => {
    if (!interest) return;
    setForm((current) => ({ ...current, session: interest }));
    setStatus('idle');
    setError(null);
    setInterest(null);
  }, [interest, setInterest]);

  // Move keyboard / screen-reader focus to the confirmation when it appears.
  useEffect(() => {
    if (status === 'sent') successRef.current?.focus({ preventScroll: true });
  }, [status]);

  const today = useMemo(() => {
    const now = new Date();
    return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
  }, []);

  const yearOptions = useMemo(() => [today.y, today.y + 1, today.y + 2], [today.y]);
  const maxDay = form.dateMonth
    ? new Date(Number(form.dateYear) || today.y, Number(form.dateMonth), 0).getDate()
    : 31;
  const isoDate =
    form.dateDay && form.dateMonth && form.dateYear
      ? `${form.dateYear}-${form.dateMonth.padStart(2, '0')}-${form.dateDay.padStart(2, '0')}`
      : '';

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (status === 'error') setStatus('idle');
  }

  // Keep the chosen day valid when the month or year changes (e.g. 31 → February).
  function updateDate(part: 'dateDay' | 'dateMonth' | 'dateYear', value: string) {
    setForm((current) => {
      const next = { ...current, [part]: value };
      if (next.dateDay && next.dateMonth) {
        const limit = new Date(Number(next.dateYear) || today.y, Number(next.dateMonth), 0).getDate();
        if (Number(next.dateDay) > limit) next.dateDay = String(limit);
      }
      return next;
    });
    if (status === 'error') setStatus('idle');
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    // Honeypot: a filled "company" field means a bot. Fail quietly.
    if (form.company.trim()) {
      setStatus('sent');
      return;
    }

    setError(null);
    setStatus('sending');

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      preferredDate: isoDate || null,
      session: form.session,
      guests: form.guests,
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
      source: 'rohaspa.com',
    };

    try {
      const endpoint = import.meta.env.VITE_RESERVATION_ENDPOINT;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      } else {
        // Front-end-only mode: a short pause keeps the interaction feeling real.
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
      setStatus('sent');
    } catch {
      setStatus('error');
      setError(`ጥያቄዎን መላክ አልቻልንም። እባክዎ ${CONTACT.phone} ይደውሉልን፤ እኛ እንከባክባለን።`);
    }
  }

  function resetForm() {
    setForm(INITIAL_FORM);
    setStatus('idle');
    setError(null);
  }

  const firstName = form.name.trim().split(' ')[0];
  const dateSummary = prettyDate(isoDate);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-forest-950 py-24 text-ivory sm:py-32 lg:py-40"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 12% 8%, rgba(39,84,69,0.65), transparent 50%), radial-gradient(ellipse at 92% 85%, rgba(201,166,107,0.16), transparent 46%), linear-gradient(160deg, #0a1d18, #071511)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'url(/images/corridor.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-950/70 to-forest-950" />

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12 xl:px-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Invitation + details */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow eyebrow-line text-gold-light/85">03 — ግንኙነት</p>
              <h2
                id="contact-title"
                className="display-section mt-5 text-[clamp(2.5rem,5.2vw,5rem)] text-ivory"
              >
                የውበት ጊዜዎ
                <br />
                <span className="text-gold-gradient">ይጠብቅዎታል።</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md font-sans text-[15px] font-light leading-[1.95] text-ivory/70 sm:text-[16px]">
ስለሚፈልጉት አገልግሎት ትንሽ ይንገሩን። በአጭር ጊዜ ውስጥ በግል
                እንመልስልዎታል።
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 grid gap-6 border-t border-ivory/10 pt-9 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <ContactDetail icon={Phone} label="ይደውሉልን">
                  <a href={CONTACT.phoneHref} className="link-quiet transition-colors hover:text-gold-light" dir="ltr">
                    {CONTACT.phone}
                  </a>
                </ContactDetail>
                <ContactDetail icon={MapPin} label="አድራሻ">
                  {CONTACT.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </ContactDetail>
                <ContactDetail icon={Clock} label="የሥራ ሰዓት">
                  {CONTACT.hours.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </ContactDetail>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <figure className="relative mt-9 overflow-hidden rounded-[2px] border border-ivory/10">
                <SmartImage
                  name="corridor"
                  alt="የሮሃ ዌይባ ውስጠኛ አገናኝ መንገድ፣ በድንጋይ ግድግዳና በለዘብተኛ መብራት የተሠራ።"
                  className="aspect-[16/9] w-full"
                  imgClassName="object-[50%_62%]"
                  sizes="(max-width: 1023px) 92vw, 34vw"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-5 font-sans text-[12px] font-light tracking-[0.04em] text-ivory/85">
                  የሮሃ ዌይባ ውስጥ · ጸጥታ ከበሩ ጀምሮ ይጀምራል
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="mt-8 max-w-sm border-l border-gold/35 pl-5 font-serif text-[1.25rem] font-normal leading-[1.7] text-ivory/70">
                ውበትዎንና ጤናዎን ማዕከል ያደረገ የግል እረፍት።
              </p>
            </Reveal>
          </div>

          {/* Reservation form */}
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1} y={38}>
            <div className="glass-dark relative min-h-[600px] overflow-hidden rounded-[3px] p-6 shadow-[0_50px_130px_-50px_rgba(0,0,0,0.85)] sm:p-9 lg:p-10">
              {/* Gold corner accent */}
              <span aria-hidden="true" className="absolute left-0 top-0 h-px w-24 bg-gradient-to-r from-gold-light/80 to-transparent" />
              <span aria-hidden="true" className="absolute left-0 top-0 h-24 w-px bg-gradient-to-b from-gold-light/80 to-transparent" />

              <AnimatePresence mode="wait" initial={false}>
                {status === 'sent' ? (
                  <motion.div
                    key="success"
                    ref={successRef}
                    tabIndex={-1}
                    role="status"
                    aria-live="polite"
                    initial={reduced ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="flex min-h-[520px] flex-col items-center justify-center text-center focus:outline-none"
                  >
                    <motion.div
                      initial={reduced ? false : { scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.12, duration: 0.9, ease: EASE }}
                      className="relative"
                    >
                      <span aria-hidden="true" className="absolute inset-0 animate-soft-pulse rounded-full bg-gold/20 blur-2xl" />
                      <LogoMark className="relative h-20 w-20" />
                    </motion.div>

                    <p className="eyebrow mt-7 text-gold-light/85">በአክብሮት ተቀብለናል</p>
                    <h3 className="mt-4 font-serif text-[2.1rem] font-medium leading-[1.35] text-ivory sm:text-[2.7rem]">
                      ጥያቄዎ
                      <br />
                      <span className="text-gold-gradient">ደርሶናል።</span>
                    </h3>
                    <p className="mt-5 max-w-md font-sans text-[14px] font-light leading-[1.9] text-ivory/65">
አመሰግናለን{firstName ? `፣ ${firstName}` : ''}። የእንግዳ አገልግሎት ባለሙያችን በአጭር ጊዜ
                      ውስጥ በ <span className="text-ivory/90">{form.email || 'ኢሜይልዎ'}</span> ያገኝዎታል፤
                      ጉብኝትዎን አብረን ለማዘጋጀት።
                    </p>

                    <dl className="mt-8 w-full max-w-sm divide-y divide-ivory/10 border-y border-ivory/10 text-left">
                      <div className="flex items-center justify-between gap-6 py-3.5">
                        <dt className="shrink-0 font-sans text-[11px] font-medium tracking-[0.06em] text-ivory/40">አገልግሎት</dt>
                        <dd className="text-right font-serif text-[1.1rem] font-normal leading-[1.5] text-ivory/90">{form.session}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-6 py-3.5">
                        <dt className="shrink-0 font-sans text-[11px] font-medium tracking-[0.06em] text-ivory/40">ቀን</dt>
                        <dd className="text-right font-serif text-[1.1rem] font-normal leading-[1.5] text-ivory/90">{dateSummary}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-6 py-3.5">
                        <dt className="shrink-0 font-sans text-[11px] font-medium tracking-[0.06em] text-ivory/40">የእንግዳ ብዛት</dt>
                        <dd className="text-right font-serif text-[1.1rem] font-normal leading-[1.5] text-ivory/90">{form.guests}</dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="link-quiet mt-8 font-sans text-[12.5px] font-medium tracking-[0.04em] text-gold-light transition-colors hover:text-ivory"
                    >
                      ሌላ ጥያቄ ይላኩ
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate={false}
                    onSubmit={handleSubmit}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    aria-label="የቀጠሮ ጥያቄ"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="eyebrow text-gold-light/80">ጉብኝትዎን ይጀምሩ</p>
                        <h3 className="mt-3 font-serif text-[1.8rem] font-medium leading-[1.35] text-ivory sm:text-[2.1rem]">
                          ቀጠሮ ይጠይቁ
                        </h3>
                      </div>
                      <span className="hidden shrink-0 font-serif text-[2.6rem] font-semibold leading-[1.3] text-ivory/15 sm:block" aria-hidden="true">
                        ሮሃ
                      </span>
                    </div>

                    <div className="mt-8 grid gap-x-7 gap-y-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="res-name" className="field-label">
                          ሙሉ ስም <span className="text-gold/80">*</span>
                        </label>
                        <input
                          id="res-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          placeholder="ሙሉ ስምዎ"
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          onInvalid={(e) => {
                            const el = e.currentTarget;
                            el.setCustomValidity(el.validity.valueMissing ? 'እባክዎ ሙሉ ስምዎን ያስገቡ።' : '');
                          }}
                          onInput={(e) => e.currentTarget.setCustomValidity('')}
                          className="field-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="res-email" className="field-label">
                          ኢሜይል <span className="text-gold/80">*</span>
                        </label>
                        <input
                          id="res-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="ኢሜይልዎ"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          onInvalid={(e) => {
                            const el = e.currentTarget;
                            el.setCustomValidity(
                              el.validity.valueMissing
                                ? 'እባክዎ የኢሜይል አድራሻዎን ያስገቡ።'
                                : 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
                            );
                          }}
                          onInput={(e) => e.currentTarget.setCustomValidity('')}
                          className="field-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="res-phone" className="field-label">
                          ስልክ <span className="font-light text-ivory/30">(አማራጭ)</span>
                        </label>
                        <input
                          id="res-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+251"
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          className="field-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="res-date-day" className="field-label">
                          የሚመርጡት ቀን <span className="font-light text-ivory/30">(አማራጭ)</span>
                        </label>
                        <div className="grid grid-cols-[0.85fr_1.45fr_0.9fr] gap-2.5 sm:grid-cols-3 sm:gap-3">
                          <div className="relative">
                            <select
                              id="res-date-day"
                              name="dateDay"
                              aria-label="ቀን"
                              value={form.dateDay}
                              onChange={(e) => updateDate('dateDay', e.target.value)}
                              className="field-input appearance-none !pr-6 !text-[14px] sm:!text-base"
                            >
                              <option value="">ቀን</option>
                              {Array.from({ length: maxDay }, (_, i) => String(i + 1)).map((day) => (
                                <option key={day} value={day}>
                                  {day}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold-light/60" strokeWidth={1.4} />
                          </div>
                          <div className="relative">
                            <select
                              id="res-date-month"
                              name="dateMonth"
                              aria-label="ወር"
                              value={form.dateMonth}
                              onChange={(e) => updateDate('dateMonth', e.target.value)}
                              className="field-input appearance-none !pr-6 !text-[14px] sm:!text-base"
                            >
                              <option value="">ወር</option>
                              {MONTH_NAMES.map((name, i) => (
                                <option key={name} value={String(i + 1)}>
                                  {name}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold-light/60" strokeWidth={1.4} />
                          </div>
                          <div className="relative">
                            <select
                              id="res-date-year"
                              name="dateYear"
                              aria-label="ዓመት"
                              value={form.dateYear}
                              onChange={(e) => updateDate('dateYear', e.target.value)}
                              className="field-input appearance-none !pr-6 !text-[14px] sm:!text-base"
                            >
                              <option value="">ዓመት</option>
                              {yearOptions.map((year) => (
                                <option key={year} value={String(year)}>
                                  {year}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold-light/60" strokeWidth={1.4} />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="res-session" className="field-label">
                          የትኛውን አገልግሎት ይፈልጋሉ? <span className="text-gold/80">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="res-session"
                            name="session"
                            required
                            value={form.session}
                            onChange={(e) => update('session', e.target.value)}
                            onInvalid={(e) => e.currentTarget.setCustomValidity('እባክዎ አንድ አገልግሎት ይምረጡ።')}
                            onInput={(e) => e.currentTarget.setCustomValidity('')}
                            className="field-input appearance-none pr-8"
                          >
                            {SESSION_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-light/60" strokeWidth={1.4} />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="res-guests" className="field-label">
                          የእንግዳ ብዛት
                        </label>
                        <div className="relative">
                          <select
                            id="res-guests"
                            name="guests"
                            value={form.guests}
                            onChange={(e) => update('guests', e.target.value)}
                            className="field-input appearance-none pr-8"
                          >
                            {GUEST_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-light/60" strokeWidth={1.4} />
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="res-message" className="field-label">
                          ሌላ ማወቅ ያለብን ነገር? <span className="font-light text-ivory/30">(አማራጭ)</span>
                        </label>
                        <textarea
                          id="res-message"
                          name="message"
                          rows={2}
                          placeholder="የሚከበሩት ዝግጅት፣ ልዩ ፍላጎትዎ ወይም የሚፈልጉት ዓይነት እረፍት…"
                          value={form.message}
                          onChange={(e) => update('message', e.target.value)}
                          className="field-input field-textarea"
                        />
                      </div>
                    </div>

                    {/* Honeypot — hidden from people, tempting to bots */}
                    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="res-company">ኩባንያ</label>
                      <input
                        id="res-company"
                        name="company"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.company}
                        onChange={(e) => update('company', e.target.value)}
                      />
                    </div>

                    {error && (
                      <p role="alert" className="mt-6 border-l-2 border-[#e0a184] pl-4 font-sans text-[13px] leading-[1.8] text-[#f0bea8]">
                        {error}
                      </p>
                    )}

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
                        <span>{status === 'sending' ? 'በጥንቃቄ በመላክ ላይ…' : 'ጥያቄውን ይላኩ'}</span>
                        {status === 'sending' ? (
                          <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border border-forest-950/30 border-t-forest-950" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                        )}
                      </button>
                      <p className="max-w-[15rem] font-sans text-[12px] font-light leading-[1.7] text-ivory/40">
                        መረጃዎ በእርስዎና በእኛ መካከል ብቻ ይቆያል። ለሶስተኛ ወገን አይጋራም።
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
