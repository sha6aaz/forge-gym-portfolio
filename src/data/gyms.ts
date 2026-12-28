import { assetPath } from "@/lib/asset";

export type GymThemeKey = "iron" | "pulse" | "apex" | "stillness";

export interface GymChapterStat {
  label: string;
  value: string;
}

export interface GymDesignTokens {
  bgHex: string;
  surfaceHex: string;
  accentHex: string;
  inkHex: string;
  radiusLabel: string;
  mood: string;
  displayUrl: string;
}

export interface GymChapterTicket {
  eyebrow: string;
  headline: string;
  meta: string;
  badge?: string;
  progressPercent?: number;
  kind: "iron" | "pulse" | "apex" | "stillness";
}

export interface GymShowcase {
  slug: string;
  index: string;
  shortName: string;
  name: string;
  city: string;
  focus: string;
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  accent: string;
  accentLabel: string;
  startingPrice: string;
  highlights: string[];
  themeKey: GymThemeKey;
  signatureFeature: string;
  ownerTakeaway: string;
  ctaLabel: string;
  stats: GymChapterStat[];
  previewHeadline: string;
  previewBadge: string;
  previewAction: string;
  tokens: GymDesignTokens;
  ticket: GymChapterTicket;
}

export const GYM_SITES: GymShowcase[] = [
  {
    slug: "iron-district",
    index: "01",
    shortName: "Iron",
    name: "Iron District",
    city: "Mumbai",
    focus: "Powerlifting & Raw Strength",
    summary:
      "Warehouse strength gym site with calibrated rack specs, clear pass pricing, and a day pass booking modal.",
    image: assetPath("/images/iron-district.jpg"),
    imageAlt: "Iron District powerlifting floor with racks and barbell plates",
    imagePosition: "object-[center_22%]",
    accent: "#F59E0B",
    accentLabel: "Iron Amber",
    startingPrice: "₹600 day pass",
    highlights: ["Equipment inventory", "Membership tiers", "Day pass modal"],
    themeKey: "iron",
    signatureFeature: "Rack & Plate Spec Sheet",
    ownerTakeaway:
      "Serious lifters check your racks and kilo plates before they ever message you.",
    ctaLabel: "Enter Iron District",
    stats: [
      { label: "City", value: "Mumbai" },
      { label: "Entry", value: "₹600 Pass" },
      { label: "Signature", value: "Rack Inventory" },
    ],
    previewHeadline: "Raw steel. Zero wait.",
    previewBadge: "POWERLIFTING FLOOR",
    previewAction: "Book ₹600 Day Pass",
    tokens: {
      bgHex: "#0A0A0A",
      surfaceHex: "#141414",
      accentHex: "#F59E0B",
      inkHex: "#F5F5F4",
      radiusLabel: "0px Sharp",
      mood: "Brutalist Coal",
      displayUrl: "irondistrict.in/floor",
    },
    ticket: {
      kind: "iron",
      eyebrow: "SPEC SHEET",
      headline: "42 Racks · Eleiko Bars",
      meta: "Day Pass ₹600",
      badge: "CALIBRATED",
    },
  },
  {
    slug: "pulse-conditioning",
    index: "02",
    shortName: "Pulse",
    name: "Pulse Conditioning",
    city: "Bengaluru",
    focus: "Boxing, HIIT & Turf",
    summary:
      "High-tempo studio website with filterable weekly class schedules, live spot counts, and instant reservations.",
    image: assetPath("/images/pulse-conditioning.jpg"),
    imageAlt: "Pulse Conditioning boxing bags and dark turf training floor",
    imagePosition: "object-[38%_20%]",
    accent: "#DC2626",
    accentLabel: "Pulse Red",
    startingPrice: "₹299 trial",
    highlights: ["Weekly timetable", "Live spot counts", "FAQ & pricing"],
    themeKey: "pulse",
    signatureFeature: "Live Spot Timetable",
    ownerTakeaway:
      "Visible spot counts turn casual browsers into same-day class bookings.",
    ctaLabel: "Enter Pulse Conditioning",
    stats: [
      { label: "City", value: "Bengaluru" },
      { label: "Trial", value: "₹299 Class" },
      { label: "Signature", value: "Live Spot Counts" },
    ],
    previewHeadline: "45 min rounds. Book your bag.",
    previewBadge: "3 SPOTS LEFT · 6:30 PM",
    previewAction: "Reserve ₹299 Trial",
    tokens: {
      bgHex: "#05070B",
      surfaceHex: "#0E111A",
      accentHex: "#DC2626",
      inkHex: "#FFFFFF",
      radiusLabel: "16px Fluid",
      mood: "High-Tempo Fight",
      displayUrl: "pulseclub.in/schedule",
    },
    ticket: {
      kind: "pulse",
      eyebrow: "TONIGHT · 6:30 PM",
      headline: "Boxing Bags Session",
      meta: "3 SPOTS LEFT",
      progressPercent: 83,
    },
  },
  {
    slug: "apex-personal",
    index: "03",
    shortName: "Apex",
    name: "Apex Private Training",
    city: "Delhi NCR",
    focus: "1-on-1 Coaching Studio",
    summary:
      "Appointment-led personal training site featuring structured coaching blocks, trainer profiles, and assessment booking.",
    image: assetPath("/images/apex-personal.jpg"),
    imageAlt: "Apex Private Training quiet strength bay with dumbbells and bench",
    imagePosition: "object-[center_18%]",
    accent: "#A88346",
    accentLabel: "Apex Stone",
    startingPrice: "₹18,000 / mo",
    highlights: ["4-step method", "Trainer bios", "Assessment booking"],
    themeKey: "apex",
    signatureFeature: "1-on-1 Assessment Flow",
    ownerTakeaway:
      "High-ticket coaching justifies itself when your page feels calm, private, and structured.",
    ctaLabel: "Enter Apex Studio",
    stats: [
      { label: "City", value: "Delhi NCR" },
      { label: "Coaching", value: "₹18k / mo" },
      { label: "Signature", value: "Private Bays" },
    ],
    previewHeadline: "Quiet bays. Coached every rep.",
    previewBadge: "MAX 3 CLIENTS / HOUR",
    previewAction: "Book Free Assessment",
    tokens: {
      bgHex: "#F4F1EA",
      surfaceHex: "#EAE4D9",
      accentHex: "#A88346",
      inkHex: "#171411",
      radiusLabel: "12px Editorial",
      mood: "Warm Stone Luxury",
      displayUrl: "apextraining.in/assess",
    },
    ticket: {
      kind: "apex",
      eyebrow: "CONCIERGE",
      headline: "1-on-1 Assessment",
      meta: "Sat 10:00 AM",
      badge: "Confirmed",
    },
  },
  {
    slug: "nordic-recovery",
    index: "04",
    shortName: "Stillness",
    name: "Stillness Athletic",
    city: "Pune",
    focus: "Gym, Sauna & Cold Plunge",
    summary:
      "Strength and contrast-therapy club site with temperature protocols, billing cycle toggle, and session slot booking.",
    image: assetPath("/images/nordic-recovery.jpg"),
    imageAlt: "Stillness Athletic dark timber sauna and cold plunge recovery space",
    imagePosition: "object-center",
    accent: "#2DD4BF",
    accentLabel: "Stillness Teal",
    startingPrice: "₹900 drop-in",
    highlights: ["Sauna + plunge guide", "Billing toggle", "Slot picker"],
    themeKey: "stillness",
    signatureFeature: "Contrast Thermal Protocol",
    ownerTakeaway:
      "Sauna and cold plunge sell faster when visitors see exact temperatures and session times.",
    ctaLabel: "Enter Stillness Athletic",
    stats: [
      { label: "City", value: "Pune" },
      { label: "Drop-in", value: "₹900 Session" },
      { label: "Signature", value: "90°C / 4°C Guide" },
    ],
    previewHeadline: "Train hard. Recover colder.",
    previewBadge: "90°C SAUNA · 4°C PLUNGE",
    previewAction: "Pick Thermal Slot",
    tokens: {
      bgHex: "#081212",
      surfaceHex: "#0E1D1D",
      accentHex: "#2DD4BF",
      inkHex: "#E6F2F0",
      radiusLabel: "999px Thermal",
      mood: "Nordic Pine & Slate",
      displayUrl: "stillness.club/thermal",
    },
    ticket: {
      kind: "stillness",
      eyebrow: "CIRCUIT",
      headline: "HEAT 90°C · COLD 4°C",
      meta: "15 MIN",
    },
  },
];

export const MARQUEE_ITEMS = [
  "IRON & POWERLIFTING",
  "BOXING & HIIT",
  "1-ON-1 COACHING",
  "SAUNA & COLD PLUNGE",
  "MOBILE-FIRST",
  "7-DAY LAUNCH",
];

export interface PortfolioFeatureCard {
  index: string;
  key: "booking" | "timetable" | "pricing" | "speed";
  title: string;
  tag: string;
  description: string;
}

export const PORTFOLIO_FEATURES: PortfolioFeatureCard[] = [
  {
    index: "01",
    key: "booking",
    title: "Trial Booking Flow",
    tag: "3 taps max",
    description:
      "Short forms for day passes, assessments, and studio tours built for one thumb.",
  },
  {
    index: "02",
    key: "timetable",
    title: "Live Spot Timetables",
    tag: "Mobile-readable",
    description:
      "Day tabs, format filters, and spot counts that stay crisp on a 360px screen.",
  },
  {
    index: "03",
    key: "pricing",
    title: "Clear Rupee Pricing",
    tag: "Zero hidden text",
    description:
      "Monthly, quarterly, and annual rates laid out clearly with billing toggles.",
  },
  {
    index: "04",
    key: "speed",
    title: "Fast Phone Speed",
    tag: "Static-first",
    description:
      "Lightweight layouts, sharp dark photography, and zero heavy animation bloat.",
  },
];

export interface ComparisonRow {
  label: string;
  oldWay: string;
  newWay: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Pricing",
    oldWay: "Buried behind 'DM for rates'",
    newWay: "Clear rupee tiers up front",
  },
  {
    label: "Class Times",
    oldWay: "Blurry story highlight or PDF",
    newWay: "Filterable day & spot timetable",
  },
  {
    label: "Trial Booking",
    oldWay: "Wait 6 hours for a WhatsApp reply",
    newWay: "One-tap pass or tour booking",
  },
  {
    label: "First Look",
    oldWay: "Generic link list with no proof",
    newWay: "Full floor mood matching your gym",
  },
];

export const STYLE_CHIPS = [
  { id: "iron", label: "Iron Amber", color: "#F59E0B" },
  { id: "pulse", label: "Pulse Red", color: "#DC2626" },
  { id: "apex", label: "Apex Stone", color: "#A88346" },
  { id: "stillness", label: "Stillness Teal", color: "#2DD4BF" },
  { id: "custom", label: "Custom", color: "#E05A2B" },
];

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: "04",
    label: "Flagship Archetypes",
    detail: "Distinct design languages",
  },
  {
    value: "40",
    label: "Conversion Sections Built",
    detail: "Pricing, timetables & flows",
  },
  {
    value: "7–14d",
    label: "Launch Window",
    detail: "Brief to live domain",
  },
  {
    value: "100%",
    label: "Mobile-First Craft",
    detail: "Tuned down to 360px",
  },
];

export interface SprintStep {
  number: string;
  dayRange: string;
  title: string;
  summary: string;
  deliverables: string[];
  ownerInput: string;
}

export const SPRINT_STEPS: SprintStep[] = [
  {
    number: "01",
    dayRange: "Day 1–2",
    title: "Strategy & Copy",
    summary:
      "We map your membership ladder, trial offer, timetable flow, and sharp gym-first headlines built to turn local searches into visits.",
    deliverables: [
      "Sitemap & conversion flow",
      "Pricing & trial offer framing",
      "Plain-English mobile copy",
    ],
    ownerInput: "Price sheet, class timings & WhatsApp number",
  },
  {
    number: "02",
    dayRange: "Day 3–4",
    title: "Custom Visual System",
    summary:
      "We tailor palette, typography, corner geometry, and photo direction around your actual floor — whether raw steel, fight turf, or calm luxury.",
    deliverables: [
      "Color & typography tokens",
      "Hero & card layout system",
      "Dark/light contrast check",
    ],
    ownerInput: "Logo file & 8–12 phone or DSLR floor photos",
  },
  {
    number: "03",
    dayRange: "Day 5–6",
    title: "Interactive Build & Mobile QA",
    summary:
      "We code the responsive site with billing toggles, filterable schedules, day-pass forms, and test every tap target on narrow 360px screens.",
    deliverables: [
      "Fast static-first codebase",
      "Interactive booking & filters",
      "360px, tablet & desktop QA",
    ],
    ownerInput: "One consolidated review round via preview link",
  },
  {
    number: "04",
    dayRange: "Day 7+",
    title: "Launch & Handover",
    summary:
      "Domain connection, SEO basics, WhatsApp/email inquiry hookup, and a clean walkthrough so your front desk stays in full control.",
    deliverables: [
      "Custom domain & SSL setup",
      "Google Maps & metadata basics",
      "Quick edit guide & handover",
    ],
    ownerInput: "Domain registrar access & launch green light",
  },
];

export type PackageId = "starter" | "flagship" | "custom";

export interface InvestmentTier {
  id: PackageId;
  name: string;
  chipLabel: string;
  price: string;
  cadence: string;
  timeline: string;
  featured?: boolean;
  badge?: string;
  description: string;
  features: string[];
  cta: string;
}

export const INVESTMENT_TIERS: InvestmentTier[] = [
  {
    id: "starter",
    name: "Starter Launch",
    chipLabel: "Starter ₹35k",
    price: "₹35,000",
    cadence: "One-time fixed scope",
    timeline: "7-day delivery",
    description:
      "A sharp, high-converting single-page site for independent gyms ready to ditch messy link trees.",
    features: [
      "Custom theme tuned to your floor",
      "Membership tiers & day-pass CTA",
      "WhatsApp & trial booking form",
      "Mobile QA down to 360px screens",
      "1 revision round + launch setup",
    ],
    cta: "Choose Starter",
  },
  {
    id: "flagship",
    name: "Flagship Club",
    chipLabel: "Flagship ₹65k",
    price: "₹65,000",
    cadence: "One-time fixed scope",
    timeline: "10–14 day delivery",
    featured: true,
    badge: "Most Chosen",
    description:
      "The complete agency showcase experience with interactive timetables, billing toggles, and full visual art direction.",
    features: [
      "Everything in Starter Launch",
      "Interactive class timetable & filters",
      "Monthly / annual billing toggle",
      "Equipment spec or trainer roster",
      "SEO basics + Google Maps polish",
      "2 revision rounds + handover guide",
    ],
    cta: "Book Flagship Build",
  },
  {
    id: "custom",
    name: "Multi-Branch / Custom",
    chipLabel: "Custom ₹1.1L+",
    price: "₹1,10,000",
    cadence: "Starting fixed scope",
    timeline: "2–3 week delivery",
    description:
      "For multi-location fitness brands, boutique chains, or recovery clubs needing tailored booking integrations.",
    features: [
      "Multi-branch location switcher",
      "Custom CMS or booking API sync",
      "Bespoke interactive calculators",
      "Full copywriting & photo curation",
      "Priority launch & QA support",
    ],
    cta: "Plan Custom Scope",
  },
];

export const PACKAGE_CHIPS: { id: PackageId; label: string; shortPrice: string }[] =
  [
    { id: "starter", label: "Starter ₹35k", shortPrice: "₹35,000" },
    { id: "flagship", label: "Flagship ₹65k", shortPrice: "₹65,000" },
    { id: "custom", label: "Custom ₹1.1L+", shortPrice: "₹1,10,000+" },
  ];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do I own the website and code after launch?",
    answer:
      "Yes. Every build is a fixed-scope project handed over cleanly to you with your domain, codebase, and full ownership. There are zero mandatory monthly retainer lock-ins.",
  },
  {
    question: "What if I only have smartphone photos of my gym?",
    answer:
      "That works to start. We guide you on a quick 15-minute shot list for natural lighting, equipment angles, and coach portraits, then grade and crop everything consistently so the site looks sharp right away.",
  },
  {
    question: "Can leads go straight to WhatsApp or my front desk email?",
    answer:
      "Yes. Every trial pass, assessment, and inquiry button can route straight to WhatsApp with a pre-filled message, your front-desk email, or a CRM/sheet webhook during launch setup.",
  },
  {
    question: "How fast can we actually go live before January?",
    answer:
      "Starter Launch sites ship in 7 days once we receive your pricing, timings, and photos. Flagship Club builds typically launch in 10 to 14 days with two review checkpoints.",
  },
  {
    question: "Are there ongoing hosting or maintenance fees?",
    answer:
      "Static-first builds run reliably on low-cost or free-tier modern hosting, so your recurring cost is mostly just your annual domain renewal. Optional content updates can be billed per request if you ever need them.",
  },
];
