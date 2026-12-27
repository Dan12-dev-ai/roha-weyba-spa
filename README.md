# ሮሃ ዌይባ (Roha Weyba)

An Amharic single-page site for **ሮሃ ዌይባ እና ስፓ (Roha Weyba and Spa)** at Dipoo, Bahir Dar, Ethiopia. The page focuses on **beauty and health** under one idea — «ውበት ከጤና ይጀምራል።» (beauty begins with health). It has four navigation sections only — **መነሻ (Home)**, **ስለ እኛ (About)**, **ሕክምናዎች (Treatments)** and **ግንኙነት (Contact)** — plus a short manifesto band between sections. All photographs come from the project folder, not generated images.

Business facts shown on the page come from the public Endod Health listing for "Roha Weyba and Spa":

- **Address:** ዲፖ፣ ባሕር ዳር፣ አማራ ክልል፣ ኢትዮጵያ
- **Phone:** +251 910 362 667
- **Hours:** every day, 8:00 am – 7:00 pm (the listing gives 2:00 morning – 1:00 evening in Ethiopian clock time); by appointment
- **Services and prices in ETB:** special woyiba 2,800; Roha full package for girls 4,350; special moroco for women 2,950; steam and sauna for one person 1,600; massage 1,000
- **Email:** no public email address was found, so the site shows none. The reservation form still asks visitors for their own email so staff can reply.

Built with **React 18 + TypeScript + Vite**, **Tailwind CSS**, **Framer Motion**, **Lenis**, **GSAP** and **Zustand**.

---

## Quick start

```bash
# Node 18.18+ recommended
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build on http://localhost:4173
npm run typecheck # TypeScript only
```

No environment variables are required. To send reservation requests to a real endpoint:

```bash
cp .env.example .env
# .env
VITE_RESERVATION_ENDPOINT=https://your-api.example.com/reservations
```

---

## Page structure

| # | Section | What happens |
|---|---------|--------------|
| — | Preloader | Short curtain (about 2 s) that lifts to reveal the page. Reduced-motion users wait under 0.5 s. |
| 01 | `#home` | Split hero: «ውበትዎን በሮሃ ይንከባከቡ።» on forest green beside the real entrance photograph with a slow settle. Two CTAs go to Contact and About. |
| 02 | `#about` | Two overlapping arched photos (lounge + detail), «ለውበትዎ ጊዜ እንሰጣለን።», a short beauty-and-health story, three values (skin, body, mind) and a quote. |
| — | Manifesto | Centered interlude on deep forest: «ውበት ከጤና ይጀምራል።» with one short paragraph and a link to Treatments. |
| 03 | `#treatments` | Five real services and packages, each with one of the project photos, price in Ethiopian birr (ETB) and duration. A row click preselects that service in the form and scrolls to Contact. Hover / focus turns a row deep forest green. |
| 04 | `#contact` | Concierge details, one real photo and the validated reservation form with an Amharic confirmation state. |
| — | Footer | Brand, the same four links, address, hours and back-to-top. |
| — | Mobile booking bar | Slides in on phones after the hero with a call button and «ቦታ ያስይዙ». It hides on the reservation section, while the menu is open and on large screens. |

The fixed header shows only four navigation items: **መነሻ · ስለ እኛ · ሕክምናዎች · ግንኙነት**. On small screens it becomes a full-screen menu with Escape close, Tab trap and focus return.

---

## Photographs

The four `.HEIC` files in the project root were converted locally with ImageMagick; the originals were left untouched. No generated placeholder images remain in `public/images/`.

### Logo and favicon

The real Roha Weyba sign photo (`logo.png` in the project root) replaced the drawn SVG mark. A round crop of the sign is used everywhere the logo appears, and a tighter crop of the face sits on a rounded forest-green square for the tab icon.

| Output | Size | Use |
|---|---|---|
| `public/images/logo-mark.webp` / `.png` | 256×256, round, transparent corners | Header, preloader, footer, reservation confirmation |
| `public/favicon.ico` | 16, 32 and 48 px | Browser tab icon |
| `public/favicon-16.png`, `favicon-32.png` | 16 and 32 px | PNG tab icons |
| `public/icon-192.png`, `icon-512.png` | 192 and 512 px | Large tab and app icons |
| `public/apple-touch-icon.png` | 180×180, solid background | iOS home screen |

`LogoMark` in `src/components/ui/Logo.tsx` renders the round mark. The original `logo.png` was not edited; the small sticker on the left of the blue disc was painted over only in the generated copies. To regenerate the files, crop the blue disc on the sign, mask it to a circle, resize, and export with ImageMagick.

| Source file in project root | Web name | Used on |
|---|---|---|
| `Download.HEIC` | `facade` | Home hero, treatment 02, preloader background |
| `newroha2.HEIC` | `lounge` | About main photo, treatments 01 and 05 |
| `ROHA23.HEIC` | `corridor` | Treatments 03, Contact background and photo card |
| `roha.HEIC` | `detail` | About overlapping photo, treatments 04 |

Each image exists as `<name>.webp` (1080×1920) and `<name>.jpg` for fallback. `og-image.jpg` (1200×630) is cropped from `Download.HEIC`. Small 24 px WebP placeholders are inlined in `src/lib/lqip.ts` for blur-up loading.

### Swapping photos

1. Replace `public/images/<name>.webp` and `.jpg` (keep the same names).
2. Update `src/lib/lqip.ts` with a tiny 24 px WebP base64 string if the colours change:

   ```bash
   magick public/images/facade.webp -resize 24x -strip -quality 50 tiny.webp
   base64 -w0 tiny.webp
   ```

---

## Folder structure

```
roha/
├─ index.html                  Amharic metadata, Open Graph, JSON-LD, preload
├─ *.HEIC                      Original photos supplied in the project folder
├─ public/
│  ├─ favicon.svg, robots.txt, sitemap.xml
│  └─ images/                  facade, lounge, corridor, detail (WebP + JPG), og-image.jpg
├─ src/
│  ├─ main.tsx                 Ethiopic + Latin font imports and React root
│  ├─ App.tsx                  Preloader, Navbar, four sections, Footer
│  ├─ styles/
│  │  ├─ tokens.css            Colour and type tokens
│  │  └─ index.css             Base, component classes, grain, reduced motion
│  ├─ lib/
│  │  ├─ data.ts               All Amharic copy, nav, treatments, contact details
│  │  ├─ lqip.ts               Inline blur-up placeholders
│  │  ├─ gsap.ts, scroll.ts    Lenis / GSAP ticker and anchor scrolling
│  ├─ store/useExperience.ts   Zustand: intro, mobile menu, cursor, form interest
│  ├─ hooks/                   useSmoothScroll, useMediaQuery, usePrefersReducedMotion
│  └─ components/
│     ├─ ui/                   SmartImage, Magnetic, Cursor, Preloader, Logo, Reveal, BookingBar
│     ├─ layout/               Navbar, Footer
│     └─ sections/             Hero, About, Manifesto, Treatments, Contact
├─ tailwind.config.ts
└─ vite.config.ts
```

---

## Design system

| Token | Value | Use |
|-------|-------|-----|
| Forest 950 / 900 | `#071511` / `#0C211B` | Dark grounds, navbar, footer |
| Forest 700 / 600 | `#1A4034` / `#275445` | Ambient green, hover depth |
| Gold | `#C9A66B` (light `#E3C894`, deep `#9A7A46`) | Accents, lines, CTAs |
| Ivory | `#F4EFE5` (`#FBF8F2`, `#E8E0D2`) | Light section grounds |
| Stone | `#D6C7B2` | Warm sand surfaces |

- **Amharic display:** Noto Serif Ethiopic (300–700), self-hosted via `@fontsource/noto-serif-ethiopic`.
- **Amharic body:** Noto Sans Ethiopic (300–700), self-hosted.
- **Latin / numerals fallback:** Cormorant Garamond and Manrope, self-hosted.
- Ethiopic has no upper or lower case and no true italic. Headings and buttons therefore use normal case, relaxed line height and light letter spacing.
- No third-party font or image requests at runtime.

---

## Accessibility and motion

- `lang="am"` on the document, Amharic skip link, labels, `aria-label`s, alt text and form validation messages.
- Visible gold focus rings; skip link to main content.
- Mobile menu moves focus to Close, traps Tab, closes on Escape and returns focus to the Menu button.
- `prefers-reduced-motion` removes reveals, smooth scrolling and large transitions and shortens the preloader.
- Custom cursor only mounts for fine pointers. Touch and keyboard users never depend on it.
- The page has no horizontal overflow at 1440×900 or 390×844.

---

## Reservation form

`src/components/sections/Contact.tsx`:

1. Required name, email and service; optional phone, preferred date and message. Messages are set in Amharic with `setCustomValidity`.
2. Honeypot `company` field; if filled the request quietly succeeds.
3. With `VITE_RESERVATION_ENDPOINT` set, it POSTs JSON:

   ```json
   {
     "name": "ሰላም ተስፋዬ",
     "email": "selam@example.com",
     "phone": "+251 910 000 000",
     "preferredDate": "2027-01-15",
     "session": "ልዩ የወይባ ጢስ",
     "guests": "2 እንግዳ",
     "message": "ለሁለት ሰው ጸጥተኛ ከሰዓት።",
     "submittedAt": "2026-12-26T10:00:00.000Z",
     "source": "rohaspa.com"
   }
   ```

   A non-2xx response shows an Amharic error with the phone number.
4. Without an endpoint, the form finishes after a short pause and keeps the data only in page state. Configure an endpoint for real persistence and email delivery.

Clicking a treatment row in `#treatments` sets `useExperience.interest` to that Amharic name. The form consumes it, preselects the service and clears the store value.

---

## SEO

`index.html` contains `lang="am"`, Amharic title and description, canonical URL, Open Graph and Twitter tags, `og:locale=am_ET`, a preload for `facade.webp`, `HealthAndBeautyBusiness` JSON-LD and an Amharic `<noscript>` summary.

Before launch, replace `https://rohaspa.com/` in `index.html`, `public/robots.txt` and `public/sitemap.xml` with the real domain. Confirm the phone, address, daily hours, services and ETB prices in `src/lib/data.ts` and `index.html` with the owner, because they come from a public directory listing and can change.

---

## Deploy on Vercel

The code is in the public GitHub repo **<https://github.com/Dan12-dev-ai/roha-weyba-spa>** (branch `main`). Vercel builds it as a static Vite site, so no server, database or environment variables are needed.

1. Sign in at **<https://vercel.com/new>** with the GitHub account `Dan12-dev-ai`.
2. Find `roha-weyba-spa` in the list and click **Import**.
3. Keep the detected settings: Framework Preset **Vite**, Build Command `npm run build`, Output Directory `dist`.
4. Click **Deploy**. The first build takes about one minute.
5. Open **Settings → Domains** to add a custom domain, then replace `https://rohaspa.com/` in `index.html`, `public/robots.txt` and `public/sitemap.xml` with that domain and push again.

Every later push to `main` deploys the site again automatically.

---

## Editing content

- **Copy, prices, durations, nav, contact details, service options:** `src/lib/data.ts`.
- **Colours, fonts, easing:** `src/styles/tokens.css` + `tailwind.config.ts`.
- **Buttons, fields, eyebrow, glass panel:** `src/styles/index.css`.
- **Hero copy and layout:** `src/components/sections/Hero.tsx`.
- **Form fields and messages:** `src/components/sections/Contact.tsx`.
- **Photo mapping:** `image` field on each item in `TREATMENTS`, and `name` props on `SmartImage`.

---

## Known limits

- The form is front-end only unless `VITE_RESERVATION_ENDPOINT` is configured.
- The design was checked in headless Chrome at 1440×900 and 390×844. Lighthouse scores and real-device motion smoothness were not measured.
- The preferred date uses three Amharic selects (ቀን / ወር / ዓመት) instead of the browser date input, so the field has no English mask. Month names and the confirmation date come from `Intl` (`am-ET`). A 31st day is clamped to 28–30 when a shorter month is chosen.
- The original HEIC photos are 9:16 phone images; crops use `object-position` to focus on the sign, lounge and corridor.
- Address, phone, hours, services and prices follow the Endod Health public listing (Dipoo, Bahir Dar). The listing shows "Mon–Sun 2:00 morning – 1:00 evening", which the site presents as 8:00 am – 7:00 pm. No email address is shown because none was found.
- The owner should confirm whether the listing's "Women only" note applies to all services or only some; the site does not state it.
- The site no longer claims a daily limit of two appointments or a 24-hour reply time, because neither is in the public listing. A reply is promised «በአጭር ጊዜ ውስጥ» (in a short time).
