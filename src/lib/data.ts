/**
 * All page content lives here, in Amharic, so copy, imagery and pricing can
 * change without touching layout or animation code.
 *
 * Business facts (Dipoo, Bahir Dar; phone; daily hours; services and ETB prices)
 * follow the public Endod Health listing for "Roha Weyba and Spa".
 */

export type MediaKey = 'facade' | 'lounge' | 'corridor' | 'detail';

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface Treatment {
  id: string;
  index: string;
  name: string;
  category: string;
  duration: string;
  price: string;
  description: string;
  image: MediaKey;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'መነሻ', href: '#home' },
  { label: 'ስለ እኛ', href: '#about' },
  { label: 'ሕክምናዎች', href: '#treatments' },
  { label: 'ግንኙነት', href: '#contact' },
];

export const CONTACT = {
  phone: '+251 910 362 667',
  phoneHref: 'tel:+251910362667',
  address: ['ዲፖ፣ ባሕር ዳር', 'አማራ ክልል', 'ኢትዮጵያ'],
  hours: ['በየቀኑ', 'ከጠዋቱ 8:00 — ከምሽቱ 7:00', 'በቀጠሮ ብቻ'],
};

/** One idea runs through the page: beauty begins with health. */
export const MANIFESTO = {
  eyebrow: 'የሮሃ አመለካከት',
  title: 'ውበት ከጤና',
  titleAccent: 'ይጀምራል።',
  body: 'እኛ ውበትን ከጤና አንለየውም። ንጹህ ቆዳ፣ የተላላ ሰውነትና ጸጥ ያለ አእምሮ — ውበትዎ የሚጀምረው ከዚህ ነው።',
  cta: 'ሕክምናዎችን ይመልከቱ',
};

export const ABOUT_VALUES = [
  {
    title: 'ንጹህ ቆዳ',
    body: 'በባሕላዊ የወይባ ጢስና እንፋሎት ቆዳዎ ይነጻል።',
  },
  {
    title: 'ቀላል ሰውነት',
    body: 'በማሳጅና በሳውና ጡንቻዎ ይላላል፣ ድካምዎም ይረግፋል።',
  },
  {
    title: 'ጸጥ አእምሮ',
    body: 'ከዕለት ትርምስ ርቀው በጸጥታ ይተነፍሱ።',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 't-woyiba',
    index: '01',
    name: 'ልዩ የወይባ ጢስ',
    category: 'የወይባ ሥነ ሥርዓት',
    duration: '60 ደቂቃ',
    price: '2,800 ብር',
    description: 'የኢትዮጵያ ባህላዊ የወይባ ጢስ እና የእንፋሎት እረፍት።',
    image: 'lounge',
  },
  {
    id: 't-roha-girls',
    index: '02',
    name: 'የሮሃ ሙሉ ጥቅል ለልጃገረዶች',
    category: 'ሙሉ ጥቅል',
    duration: '2 ሰዓት',
    price: '4,350 ብር',
    description: 'በሮሃ ዌይባ ለልጃገረዶች የተዘጋጀ ሙሉ የእንክብካቤ ጥቅል።',
    image: 'facade',
  },
  {
    id: 't-moroco',
    index: '03',
    name: 'ልዩ ሞሮኮ ለሴቶች',
    category: 'የሞሮኮ እረፍት',
    duration: '1 ሰዓት 15 ደቂቃ',
    price: '2,950 ብር',
    description: 'ለሴቶች የተዘጋጀ ልዩ የሞሮኮ እረፍት።',
    image: 'detail',
  },
  {
    id: 't-steam',
    index: '04',
    name: 'እንፋሎትና ሳውና ለአንድ ሰው',
    category: 'ሳውናና እንፋሎት',
    duration: '1 ሰዓት 30 ደቂቃ',
    price: '1,600 ብር',
    description: 'የፊት ማጽዳት፣ ውኃና ሳሙና የተካተቱበት የእንፋሎትና ሳውና እረፍት።',
    image: 'corridor',
  },
  {
    id: 't-massage',
    index: '05',
    name: 'ማሳጅ',
    category: 'የሰውነት እንክብካቤ',
    duration: '45 ደቂቃ',
    price: '1,000 ብር',
    description: 'በባለሙያ የሚሰጥ የሰውነት ማስታገሻ።',
    image: 'lounge',
  },
];

export const SESSION_OPTIONS = [
  'ልዩ የወይባ ጢስ',
  'የሮሃ ሙሉ ጥቅል ለልጃገረዶች',
  'ልዩ ሞሮኮ ለሴቶች',
  'እንፋሎትና ሳውና ለአንድ ሰው',
  'ማሳጅ',
  'ሌላ አገልግሎት',
];

export const GUEST_OPTIONS = ['1 እንግዳ', '2 እንግዳ', '3–4 እንግዳ', 'የግል ቦታ ብቻ'];
