export type GymThemeKey = "iron" | "pulse" | "apex" | "stillness";

export interface GymChapterStat {
  label: string;
  value: string;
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
    image: "/images/iron-district.jpg",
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
    image: "/images/pulse-conditioning.jpg",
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
    image: "/images/apex-personal.jpg",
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
    image: "/images/nordic-recovery.jpg",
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
