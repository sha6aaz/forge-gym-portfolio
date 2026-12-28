export interface GymShowcase {
  slug: string;
  index: string;
  name: string;
  city: string;
  focus: string;
  summary: string;
  image: string;
  imageAlt: string;
  accent: string;
  startingPrice: string;
  highlights: string[];
}

export const GYM_SITES: GymShowcase[] = [
  {
    slug: "iron-district",
    index: "01",
    name: "Iron District",
    city: "Mumbai",
    focus: "Powerlifting & Raw Strength",
    summary:
      "Warehouse strength gym site with calibrated rack specs, clear pass pricing, and a day pass booking modal.",
    image: "/images/iron-district.jpg",
    imageAlt: "Iron District powerlifting floor with racks and barbell plates",
    accent: "#F59E0B",
    startingPrice: "₹600 day pass",
    highlights: ["Equipment inventory", "Membership tiers", "Day pass modal"],
  },
  {
    slug: "pulse-conditioning",
    index: "02",
    name: "Pulse Conditioning",
    city: "Bengaluru",
    focus: "Boxing, HIIT & Turf",
    summary:
      "High-tempo studio website with filterable weekly class schedules, live spot counts, and instant reservations.",
    image: "/images/pulse-conditioning.jpg",
    imageAlt: "Pulse Conditioning boxing bags and dark turf training floor",
    accent: "#EF4444",
    startingPrice: "₹299 trial",
    highlights: ["Weekly timetable", "Live spot counts", "FAQ & pricing"],
  },
  {
    slug: "apex-personal",
    index: "03",
    name: "Apex Private Training",
    city: "Delhi NCR",
    focus: "1-on-1 Coaching Studio",
    summary:
      "Appointment-led personal training site featuring structured coaching blocks, trainer profiles, and assessment booking.",
    image: "/images/apex-personal.jpg",
    imageAlt: "Apex Private Training quiet strength bay with dumbbells and bench",
    accent: "#A88346",
    startingPrice: "₹18,000 / mo",
    highlights: ["4-step method", "Trainer bios", "Assessment booking"],
  },
  {
    slug: "nordic-recovery",
    index: "04",
    name: "Stillness Athletic",
    city: "Pune",
    focus: "Gym, Sauna & Cold Plunge",
    summary:
      "Strength and contrast-therapy club site with temperature protocols, billing cycle toggle, and session slot booking.",
    image: "/images/nordic-recovery.jpg",
    imageAlt: "Stillness Athletic dark timber sauna and cold plunge recovery space",
    accent: "#2DD4BF",
    startingPrice: "₹900 drop-in",
    highlights: ["Sauna + plunge guide", "Billing toggle", "Slot picker"],
  },
];

export const PORTFOLIO_FEATURES = [
  {
    index: "01",
    title: "Trial & Tour Forms",
    description:
      "Short booking flows for day passes, free assessments, and studio walkthroughs built to work fast with one thumb.",
  },
  {
    index: "02",
    title: "Class Timetables",
    description:
      "Day tabs, format filters, spot counters, and one-tap reservations that stay readable on a 360px phone screen.",
  },
  {
    index: "03",
    title: "Membership Pricing",
    description:
      "Straight rupee tables with monthly, multi-month, and annual rates laid out clearly with zero hidden disclaimers.",
  },
  {
    index: "04",
    title: "Fast Mobile Speed",
    description:
      "Static-first pages, restrained typography, optimized dark photography, and zero heavy animation scripts.",
  },
];
