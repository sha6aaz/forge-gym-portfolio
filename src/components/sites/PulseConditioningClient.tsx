"use client";

import { useState, useEffect } from "react";
import { assetPath } from "@/lib/asset";
import {
  Menu,
  X,
  Check,
  MapPin,
  Clock,
  Phone,
  ChevronDown,
  ArrowRight,
  MessageSquare,
  Car,
  ShieldCheck,
  Droplets,
  Timer,
} from "lucide-react";
import { BackToPortfolio } from "@/components/BackToPortfolio";

type Category = "All" | "Boxing" | "HIIT" | "Turf";
type DayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";

interface GymClass {
  id: string;
  day: DayKey;
  time: string;
  title: string;
  category: Exclude<Category, "All">;
  coach: string;
  duration: string;
  spots: number;
}

interface Phase {
  step: string;
  time: string;
  title: string;
  detail: string;
  bullets: string[];
}

interface Zone {
  index: string;
  name: string;
  summary: string;
  specs: string[];
}

interface Coach {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  discipline: Exclude<Category, "All">;
  credentials: string;
  bio: string;
  focus: string;
}

interface Review {
  name: string;
  profile: string;
  statLabel: string;
  statValue: string;
  quote: string;
}

interface Pack {
  name: string;
  price: string;
  perClass: string;
  tagline: string;
  inclusions: string[];
  highlight?: boolean;
}

interface FaqItem {
  q: string;
  a: string;
}

const MAX_CLASS_CAPACITY = 18;

const RED_STRIPE_ACCENT = {
  backgroundImage:
    "repeating-linear-gradient(-45deg, rgba(239,68,68,0.22) 0px, rgba(239,68,68,0.22) 8px, transparent 8px, transparent 18px)",
};

const RED_MICRO_STRIPE = {
  backgroundImage:
    "repeating-linear-gradient(-45deg, #EF4444 0px, #EF4444 6px, rgba(239,68,68,0.18) 6px, rgba(239,68,68,0.18) 12px)",
};

const NAV_LINKS = [
  { href: "#format", label: "Format" },
  { href: "#zones", label: "Zones" },
  { href: "#timetable", label: "Timetable" },
  { href: "#coaches", label: "Coaches" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#location", label: "Location" },
];

const HERO_SPECS = [
  { value: "45–60 min", label: "Coached sessions" },
  { value: "Max 18", label: "Athletes per class" },
  { value: "12 Bags", label: "Leather heavy bags" },
  { value: "25m Turf", label: "Weighted sled lane" },
];

const PHASES: Phase[] = [
  {
    step: "PHASE 01",
    time: "08 — 10 MIN",
    title: "Warm-Up & Prep",
    detail:
      "Every session opens on the clock with dynamic mobility, rope work or footwork patterns, and clean reps to raise core temperature before load.",
    bullets: [
      "Joint rotation & shoulder/hip activation",
      "Shadowboxing cues or movement standards",
      "Gradual heart-rate build before round 1",
    ],
  },
  {
    step: "PHASE 02",
    time: "28 — 36 MIN",
    title: "Work Blocks",
    detail:
      "Structured 3-minute rounds with tight 60-second recovery windows. Coaches call pace, technique fixes, and smart scaling across every station.",
    bullets: [
      "Boxing combo rounds on heavy bags & mitts",
      "Erg intervals across Ski, Row & AirBike",
      "Prowler sled pushes, carries & sandbags",
    ],
  },
  {
    step: "PHASE 03",
    time: "06 — 10 MIN",
    title: "Finisher & Cool-Down",
    detail:
      "One honest push to empty the tank, followed by nasal down-regulation breathing and short mobility work so you leave sharp instead of wrecked.",
    bullets: [
      "Timed core or partner conditioning finisher",
      "Guided heart-rate recovery on turf",
      "Quick wrap-down & post-session hydration",
    ],
  },
];

const STUDIO_ZONES: Zone[] = [
  {
    index: "01",
    name: "Bag Wall",
    summary:
      "Twelve heavy leather bags hung from overhead steel I-beam rails with clean spacing for footwork angles and partner pads.",
    specs: [
      "12 commercial leather heavy bags on steel chains",
      "Double-end bags, aqua bags & curved focus mitts",
      "Overhead LED round timer visible from every lane",
      "Shock-absorbent matte rubber flooring",
    ],
  },
  {
    index: "02",
    name: "Turf Sled Lane",
    summary:
      "A 25-meter high-friction marked turf strip built for explosive starts, heavy sled pushes, and team relays.",
    specs: [
      "25m distance-marked indoor conditioning turf",
      "Heavy prowler sleds with Olympic bumper stacks",
      "Farmer carry handles, sandbags & battle ropes",
      "Enough width for 4 parallel sprint lanes",
    ],
  },
  {
    index: "03",
    name: "Erg Bay — Ski / Row / Bike",
    summary:
      "Dedicated engine corner paired with cast kettlebells for honest aerobic capacity and lactate threshold work.",
    specs: [
      "Concept2 RowErgs, SkiErgs & Assault AirBikes",
      "Kettlebells from 8 kg to 32 kg & slam balls",
      "Plyo boxes with soft-edge landings",
      "Clear wattage & pace monitors for interval tracking",
    ],
  },
  {
    index: "04",
    name: "Showers & Towel Desk",
    summary:
      "Built around Indiranagar work schedules so you can finish a 06:30 class and head straight into meetings.",
    specs: [
      "Private hot showers with fresh towels provided",
      "Day lockers, hair dryers & chilled water station",
      "Sanitized loaner gloves & hand wrap counter",
      "Early check-in waiting bench off 100ft Road",
    ],
  },
];

const DAYS: DayKey[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const CATEGORIES: Category[] = ["All", "Boxing", "HIIT", "Turf"];

const SCHEDULE: GymClass[] = [
  { id: "m1", day: "Mon", time: "06:30", title: "Heavy Bag Fundamentals", category: "Boxing", coach: "Vikram", duration: "45 min", spots: 5 },
  { id: "m2", day: "Mon", time: "07:30", title: "Red Zone Intervals", category: "HIIT", coach: "Meera", duration: "45 min", spots: 3 },
  { id: "m3", day: "Mon", time: "18:30", title: "Sled & Carry Circuit", category: "Turf", coach: "Karthik", duration: "50 min", spots: 6 },
  { id: "m4", day: "Mon", time: "19:45", title: "Pad Work & Conditioning", category: "Boxing", coach: "Vikram", duration: "50 min", spots: 2 },
  { id: "t1", day: "Tue", time: "06:30", title: "Metcon Engine", category: "HIIT", coach: "Meera", duration: "45 min", spots: 4 },
  { id: "t2", day: "Tue", time: "07:30", title: "Turf Speed & Agilities", category: "Turf", coach: "Karthik", duration: "45 min", spots: 7 },
  { id: "t3", day: "Tue", time: "18:30", title: "Technical Sparring Prep", category: "Boxing", coach: "Vikram", duration: "60 min", spots: 3 },
  { id: "w1", day: "Wed", time: "06:30", title: "Row, Ski & Kettlebell", category: "HIIT", coach: "Meera", duration: "45 min", spots: 5 },
  { id: "w2", day: "Wed", time: "18:00", title: "Bag Power Rounds", category: "Boxing", coach: "Vikram", duration: "45 min", spots: 4 },
  { id: "w3", day: "Wed", time: "19:15", title: "Heavy Turf Relay", category: "Turf", coach: "Karthik", duration: "50 min", spots: 8 },
  { id: "th1", day: "Thu", time: "06:30", title: "Boxing Footwork & Core", category: "Boxing", coach: "Vikram", duration: "45 min", spots: 6 },
  { id: "th2", day: "Thu", time: "07:30", title: "Threshold Conditioning", category: "HIIT", coach: "Meera", duration: "45 min", spots: 2 },
  { id: "th3", day: "Thu", time: "19:00", title: "Sandbag & Prowler", category: "Turf", coach: "Karthik", duration: "50 min", spots: 4 },
  { id: "f1", day: "Fri", time: "06:30", title: "Friday Fight Club", category: "Boxing", coach: "Vikram", duration: "50 min", spots: 3 },
  { id: "f2", day: "Fri", time: "18:30", title: "All-Out HIIT 45", category: "HIIT", coach: "Meera", duration: "45 min", spots: 5 },
  { id: "f3", day: "Fri", time: "19:45", title: "Team Turf Grinder", category: "Turf", coach: "Karthik", duration: "55 min", spots: 6 },
  { id: "s1", day: "Sat", time: "08:00", title: "Open Bag Lab", category: "Boxing", coach: "Vikram", duration: "60 min", spots: 7 },
  { id: "s2", day: "Sat", time: "09:30", title: "Weekend Turf Engine", category: "Turf", coach: "Karthik", duration: "60 min", spots: 4 },
  { id: "s3", day: "Sat", time: "11:00", title: "Sweat & Recover HIIT", category: "HIIT", coach: "Meera", duration: "45 min", spots: 6 },
];

const COACHES: Coach[] = [
  {
    name: "Vikram Shetty",
    firstName: "Vikram",
    initials: "VS",
    role: "Head Boxing Coach",
    discipline: "Boxing",
    credentials: "Ex-State Amateur · 9 yrs coaching",
    bio: "Breaks boxing down into clean balance, hip rotation, and breath control. Even first-timers leave round three hitting sharp combos instead of swinging tired.",
    focus: "Guard mechanics, footwork & heavy bag power",
  },
  {
    name: "Meera Krishnan",
    firstName: "Meera",
    initials: "MK",
    role: "HIIT & Engine Lead",
    discipline: "HIIT",
    credentials: "CSCS · Endurance Conditioning",
    bio: "Designs our weekly energy-system progression across rowers, SkiErgs, and kettlebells so classes push real output without turning into chaotic burpee circuits.",
    focus: "Pacing strategy, aerobic engine & kettlebell form",
  },
  {
    name: "Karthik Gowda",
    firstName: "Karthik",
    initials: "KG",
    role: "Turf & Strength Coach",
    discipline: "Turf",
    credentials: "S&C Level 2 · Hybrid Race Coach",
    bio: "Runs sled, carry, and team relay sessions on the 25m turf lane. Works closely with runners, football players, and weekend hybrid race athletes.",
    focus: "Sled mechanics, loaded carries & explosive speed",
  },
];

const REVIEWS: Review[] = [
  {
    name: "Ananya R.",
    profile: "Design Lead, Domlur",
    statLabel: "Attendance",
    statValue: "92 classes in 7 mos",
    quote:
      "Capping classes at 18 actually changes everything. Vikram catches small shoulder habits mid-round, and you are never sharing a bag or waiting on a rower.",
  },
  {
    name: "Raghav P.",
    profile: "Backend Engineer, Indiranagar",
    statLabel: "2K Row Time",
    statValue: "8:14 → 7:19",
    quote:
      "I came in for boxing once a week and stayed for Meera's morning erg blocks. Best 45-minute return on time in the neighbourhood.",
  },
  {
    name: "Shruti N.",
    profile: "Founder, Koramangala",
    statLabel: "Turf Prowler",
    statValue: "+60 kg working push",
    quote:
      "Dark lighting, loud timer, clean showers, zero fluff. You show up at 06:30, work hard with a good room of people, and you are out the door by 07:35.",
  },
];

const PACKS: Pack[] = [
  {
    name: "5-Class Pack",
    price: "₹2,200",
    perClass: "₹440 / class",
    tagline: "Easy weekly rotation alongside lifting or running.",
    inclusions: [
      "Valid across Boxing, HIIT & Turf",
      "45-day validity from first booking",
      "Free loaner gloves & towel",
    ],
  },
  {
    name: "10-Class Pack",
    price: "₹3,900",
    perClass: "₹390 / class",
    tagline: "Most flexible value for 2–3 sessions a week.",
    inclusions: [
      "Valid across all three formats",
      "90-day validity from first booking",
      "1 guest pass for a friend",
      "Free loaner gloves & towel",
    ],
  },
  {
    name: "Unlimited Monthly",
    price: "₹4,800",
    perClass: "per month",
    tagline: "Train daily with full timetable priority and no contract.",
    inclusions: [
      "Unlimited Boxing, HIIT & Turf classes",
      "Advance 7-day spot booking",
      "Locker, showers & towel desk",
      "Pause or cancel before next billing",
    ],
    highlight: true,
  },
  {
    name: "Annual Unlimited",
    price: "₹44,000",
    perClass: "₹3,667 / mo",
    tagline: "Locked-in rate for consistent year-round training.",
    inclusions: [
      "Everything in Unlimited Monthly",
      "Personal hand wraps + glove kit",
      "Two 14-day travel freezes included",
      "4 guest passes per year",
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    q: "Do I need to bring my own hand wraps or boxing gloves?",
    a: "No for your first session. The ₹299 trial includes sanitized loaner gloves and cotton wraps. Regular members usually buy their own wraps at the desk (₹350) for hygiene while continuing to use loaner gloves, or bring their own 12–16 oz pair.",
  },
  {
    q: "What fitness level do I need before joining?",
    a: "Any level works. Every class runs on time intervals rather than fixed rep counts, so beginners and experienced athletes work side by side at their own output. Coaches give clear scaling options before round one starts.",
  },
  {
    q: "What is your late cancellation policy?",
    a: "Because classes are capped at 18 athletes, cancel at least 6 hours before class start to keep your credit. Late cancellations or no-shows forfeit that class credit from packs.",
  },
  {
    q: "Is there parking near 100ft Road?",
    a: "Two-wheeler parking is available in the recessed bay right beside the building entrance. For cars, side-street parking along 12th Main / 6th Cross is typically open before 09:00 and after 19:00; we are also a 6-minute walk from Indiranagar Metro.",
  },
  {
    q: "Are showers, towels, and lockers available?",
    a: "Yes. Private hot showers, fresh bath towels, hair dryers, and digital day lockers are included for all trial visitors, pack holders, and monthly members.",
  },
  {
    q: "Can I freeze a class pack or unlimited membership?",
    a: "Packs already come with extended validity (45 days for 5-class, 90 days for 10-class). Unlimited Monthly allows a 1-time 14-day pause for travel or recovery; Annual Unlimited includes two 14-day freezes.",
  },
];

export function PulseConditioningClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState<DayKey>("Mon");
  const [category, setCategory] = useState<Category>("All");
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [spotsConfirmed, setSpotsConfirmed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [trialName, setTrialName] = useState("");
  const [trialPhone, setTrialPhone] = useState("");
  const [trialFormat, setTrialFormat] = useState<Exclude<Category, "All">>("Boxing");
  const [trialPlan, setTrialPlan] = useState("First Trial (₹299)");
  const [trialError, setTrialError] = useState("");
  const [trialSent, setTrialSent] = useState(false);

  const visibleClasses = SCHEDULE.filter(
    (c) => c.day === activeDay && (category === "All" || c.category === category)
  );

  const reservedClasses = SCHEDULE.filter((c) => reservedIds.includes(c.id));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleReserve(id: string) {
    setSpotsConfirmed(false);
    setReservedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function jumpToTrial(format: Exclude<Category, "All">, plan?: string) {
    setTrialFormat(format);
    if (plan) setTrialPlan(plan);
    setTrialSent(false);
    setTrialError("");
    const el = document.getElementById("trial");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  function handleTrialSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trialName.trim().length < 2) {
      setTrialError("Enter your name.");
      return;
    }
    if (trialPhone.replace(/\D/g, "").length < 10) {
      setTrialError("Enter a valid 10-digit phone number.");
      return;
    }
    setTrialError("");
    setTrialSent(true);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#05070B] text-white selection:bg-[#EF4444] selection:text-white">
      {/* 1. Sticky High-Voltage Navbar + Mobile Drawer */}
      <header className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#05070B]/90 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#EF4444] to-transparent"
        />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF4444]"
          >
            <span
              className="relative flex h-3 w-3 items-center justify-center rounded-full bg-[#EF4444] shadow-[0_0_12px_rgba(239,68,68,0.85)]"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            <span className="text-sm font-bold tracking-tight text-white sm:text-base">
              Pulse <span className="font-semibold text-[#F87171]">Conditioning</span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-xs font-medium text-[#94A3B8] lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-2.5 py-1.5 transition-colors hover:bg-[#131A26] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#trial"
              className="hidden min-h-[42px] items-center justify-center rounded-full bg-[#EF4444] px-5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_-4px_rgba(239,68,68,0.65)] transition-colors hover:bg-[#DC2626] sm:inline-flex"
            >
              Book Trial
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="pulse-mobile-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#243044] bg-[#0D121A] text-white transition-colors hover:border-[#EF4444] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="pulse-mobile-drawer"
            className="border-t border-[#1E293B] bg-[#0D121A] px-4 pb-5 pt-3 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[46px] items-center justify-between rounded-xl px-3 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-[#131A26] hover:text-[#F87171]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                </a>
              ))}
            </nav>
            <a
              href="#trial"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#EF4444] px-5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_24px_-6px_rgba(239,68,68,0.7)]"
            >
              Book First Trial (₹299)
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* 2. Full-Bleed Night Fight Club & Turf Hero */}
        <section className="relative flex min-h-[84dvh] flex-col justify-between overflow-hidden border-b border-[#1E293B] bg-[#05070B]">
          <img
            src={assetPath("/images/pulse-conditioning.jpg")}
            alt="Pulse Conditioning concrete studio with black heavy boxing bags hanging along the left beam and a weighted prowler sled on the 25m turf lane"
            className="absolute inset-0 h-full w-full object-cover object-[50%_46%]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#05070B]/92 via-[#05070B]/62 to-[#05070B]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/30 to-[#05070B]/48"
          />
          {/* Subtle angled red tape accent on top-right corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-10 hidden h-20 w-72 rotate-[-18deg] opacity-60 sm:block"
            style={RED_STRIPE_ACCENT}
          />

          {/* Hero copy */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/50 bg-[#05070B]/80 px-4 py-1.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#EF4444] shadow-[0_0_10px_#EF4444]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                  <span className="text-[#F87171]">Indiranagar</span> · 100ft Road, Bengaluru
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.0] tracking-tight text-white sm:text-6xl lg:text-[66px]">
                Boxing, HIIT, and{" "}
                <span className="text-[#EF4444]">heavy turf.</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                Structured 45-to-60-minute conditioning rounds coached in tight
                groups of 18. Show up, wrap your hands, and hit the clock.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#trial"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#EF4444] px-8 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_30px_-6px_rgba(239,68,68,0.75)] transition-colors hover:bg-[#DC2626]"
                >
                  <span>Book First Trial (₹299)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#timetable"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#334155] bg-[#0D121A]/80 px-8 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-[#EF4444] hover:bg-[#131A26]"
                >
                  See Timetable
                </a>
              </div>
            </div>
          </div>

          {/* Pinned bottom midnight slate spec strip */}
          <div className="relative z-10 border-t border-[#1E293B] bg-[#0D121A]/90 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {HERO_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-[#1E293B] border-t-2 border-t-[#EF4444] bg-[#131A26]/90 px-4 py-3"
                  >
                    <p className="font-mono text-base font-bold text-white sm:text-lg">
                      {spec.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-[#94A3B8]">
                      {spec.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. About / How a Session Works */}
        <section id="format" className="scroll-mt-16 border-b border-[#1E293B] bg-[#05070B]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                  How a Session Works
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Built on a round clock, not guesswork.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#94A3B8] lg:col-span-5">
                No overcrowding and no random circuit burnout. Every class caps
                at 18 athletes and follows three disciplined blocks coached live
                from start to finish.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {PHASES.map((phase) => (
                <div
                  key={phase.step}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#1E293B] border-t-2 border-t-[#EF4444] bg-[#131A26] p-6 shadow-[0_0_24px_-14px_rgba(239,68,68,0.5)] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#1E293B] pb-4 font-mono text-xs">
                      <span className="rounded-full bg-[#EF4444]/15 px-3 py-1 font-semibold text-[#F87171]">
                        {phase.step}
                      </span>
                      <span className="text-[#94A3B8]">{phase.time}</span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {phase.detail}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {phase.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EF4444]"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { k: "Cap", v: "18 athletes maximum" },
                { k: "Gear", v: "Wraps & loaners ready" },
                { k: "Coaching", v: "Form cues every round" },
                { k: "Check-in", v: "Arrive 10 min early" },
              ].map((stat) => (
                <div
                  key={stat.k}
                  className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0D121A] px-5 py-4"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#F87171]">
                    {stat.k}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {stat.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Studio Zones & Gear */}
        <section id="zones" className="scroll-mt-16 border-b border-[#1E293B] bg-[#0D121A]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                  Studio Floor
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Zones &amp; conditioning gear
                </h2>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                Concrete acoustics · Clean layout
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {STUDIO_ZONES.map((zone) => (
                <div
                  key={zone.index}
                  className="rounded-xl border border-[#1E293B] bg-[#131A26] p-6 transition-colors hover:border-[#EF4444]/60 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#1E293B] pb-4 font-mono text-xs">
                    <span className="rounded-full bg-[#EF4444] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      ZONE {zone.index}
                    </span>
                    <span className="text-[#94A3B8]">{zone.name}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">
                    {zone.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {zone.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {zone.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Interactive Weekly Timetable */}
        <section id="timetable" className="scroll-mt-16 border-b border-[#1E293B] bg-[#05070B]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                  Live Schedule
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Weekly class timetable
                </h2>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#243044] bg-[#131A26] px-4 py-1.5 font-mono text-xs text-[#E2E8F0]">
                <span className="h-2 w-2 rounded-full bg-[#EF4444]" aria-hidden="true" />
                {reservedIds.length} spot{reservedIds.length === 1 ? "" : "s"} reserved
              </span>
            </div>

            {/* High-Tempo Pill Filters */}
            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                className="flex gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Select day of week"
              >
                {DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={activeDay === day}
                    onClick={() => setActiveDay(day)}
                    className={`min-h-[44px] shrink-0 rounded-full border px-5 font-mono text-xs font-semibold uppercase tracking-wider transition-all ${
                      activeDay === day
                        ? "border-[#EF4444] bg-[#EF4444] text-white shadow-[0_0_18px_-4px_rgba(239,68,68,0.75)]"
                        : "border-[#243044] bg-[#131A26] text-[#94A3B8] hover:border-[#EF4444]/60 hover:text-white"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by discipline">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[42px] rounded-full border px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      category === cat
                        ? "border-[#EF4444] bg-white text-[#05070B]"
                        : "border-[#243044] bg-[#0D121A] text-[#94A3B8] hover:border-[#475569] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Reserved Tray Banner */}
            {reservedClasses.length > 0 && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#EF4444]/80 bg-[#180E12] shadow-[0_0_24px_-8px_rgba(239,68,68,0.45)]">
                <div className="h-1.5 w-full" style={RED_MICRO_STRIPE} aria-hidden="true" />
                <div className="p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                        {spotsConfirmed ? "Spots Held (Demo)" : "Reserved Tray"}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {reservedClasses.length} class
                        {reservedClasses.length === 1 ? "" : "es"} selected for
                        your week
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReservedIds([]);
                          setSpotsConfirmed(false);
                        }}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#334155] bg-[#05070B] px-4 text-xs font-semibold uppercase tracking-wider text-[#E2E8F0] hover:border-white"
                      >
                        Clear all
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpotsConfirmed(true)}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#EF4444] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#DC2626]"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {spotsConfirmed ? "Confirmed (Demo)" : "Confirm Spots"}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {reservedClasses.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleReserve(item.id)}
                        className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#05070B] px-3.5 font-mono text-xs text-white hover:border-[#EF4444]"
                        aria-label={`Remove ${item.day} ${item.time} ${item.title}`}
                      >
                        <span>
                          {item.day} {item.time} · {item.title}
                        </span>
                        <X className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Class list with bold red spot-count progress bars */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0D121A]">
              <div className="h-1 w-full bg-gradient-to-r from-[#EF4444] via-[#DC2626] to-transparent" aria-hidden="true" />
              {visibleClasses.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-[#94A3B8]">
                  No {category} classes on {activeDay}. Choose another day or
                  filter.
                </p>
              ) : (
                <div className="divide-y divide-[#1E293B]">
                  {visibleClasses.map((item) => {
                    const isReserved = reservedIds.includes(item.id);
                    const spotsLeft = Math.max(0, item.spots - (isReserved ? 1 : 0));
                    const booked = MAX_CLASS_CAPACITY - spotsLeft;
                    const fillPercent = Math.min(
                      100,
                      Math.round((booked / MAX_CLASS_CAPACITY) * 100)
                    );
                    const urgent = spotsLeft <= 3;

                    return (
                      <div
                        key={item.id}
                        className={`flex flex-col gap-4 px-4 py-5 transition-colors sm:px-6 lg:flex-row lg:items-center lg:justify-between ${
                          isReserved ? "bg-[#1A1115]" : "hover:bg-[#131A26]"
                        }`}
                      >
                        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
                          <span className="inline-flex w-16 shrink-0 items-center justify-center rounded-lg border border-[#243044] bg-[#05070B] py-1.5 font-mono text-sm font-bold text-white">
                            {item.time}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-bold text-white">
                                {item.title}
                              </h3>
                              <span className="rounded-full border border-[#EF4444]/40 bg-[#EF4444]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F87171]">
                                {item.category}
                              </span>
                            </div>
                            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                              Coach {item.coach} · {item.duration}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5 lg:justify-end">
                          {/* Spot-count progress bar */}
                          <div className="w-full sm:w-44">
                            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                              <span
                                className={
                                  isReserved
                                    ? "font-semibold text-white"
                                    : urgent
                                    ? "font-semibold text-[#F87171]"
                                    : "text-[#94A3B8]"
                                }
                              >
                                {isReserved
                                  ? `Booked (${spotsLeft} left)`
                                  : `${spotsLeft} of ${MAX_CLASS_CAPACITY} open`}
                              </span>
                              <span className="text-[#64748B]">{fillPercent}%</span>
                            </div>
                            <div
                              className="h-2 w-full overflow-hidden rounded-full bg-[#1E293B]"
                              role="progressbar"
                              aria-valuenow={booked}
                              aria-valuemin={0}
                              aria-valuemax={MAX_CLASS_CAPACITY}
                              aria-label={`${booked} of ${MAX_CLASS_CAPACITY} spots filled for ${item.title}`}
                            >
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#DC2626] to-[#EF4444] transition-all duration-300"
                                style={{ width: `${fillPercent}%` }}
                              />
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleReserve(item.id)}
                            className={`inline-flex min-h-[44px] min-w-[140px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-5 text-xs font-bold uppercase tracking-wider transition-all ${
                              isReserved
                                ? "border-white bg-white text-[#05070B]"
                                : "border-[#EF4444] bg-[#EF4444] text-white shadow-[0_0_16px_-6px_rgba(239,68,68,0.8)] hover:bg-[#DC2626]"
                            }`}
                          >
                            {isReserved && (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{isReserved ? "Reserved" : "Reserve Spot"}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 6. Coaches */}
        <section id="coaches" className="scroll-mt-16 border-b border-[#1E293B] bg-[#0D121A]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                  Coaching Team
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Led by specialists on the clock
                </h2>
              </div>
              <p className="text-sm text-[#94A3B8]">
                One dedicated coach leads every session of 18.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {COACHES.map((coach) => (
                <div
                  key={coach.name}
                  className="flex flex-col justify-between rounded-xl border border-[#1E293B] border-t-2 border-t-[#EF4444] bg-[#131A26] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] pb-5">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#EF4444]/60 bg-[#EF4444]/15 font-mono text-sm font-bold text-[#F87171]">
                          {coach.initials}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">
                            {coach.name}
                          </h3>
                          <p className="text-xs font-medium text-[#94A3B8]">
                            {coach.role}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#05070B] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F87171]">
                        {coach.discipline}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#F87171]">
                      {coach.credentials}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                      {coach.bio}
                    </p>
                    <p className="mt-4 border-t border-[#1E293B] pt-4 text-xs text-[#94A3B8]">
                      <strong className="text-white">Focus:</strong>{" "}
                      {coach.focus}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      jumpToTrial(
                        coach.discipline,
                        `First Trial — ${coach.discipline} with ${coach.firstName}`
                      )
                    }
                    className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#2B3A52] bg-[#05070B] px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#EF4444] hover:bg-[#EF4444]"
                  >
                    <span>Try {coach.discipline} with {coach.firstName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Member Stories & Reviews */}
        <section id="reviews" className="scroll-mt-16 border-b border-[#1E293B] bg-[#05070B]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                  Member Stories
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Built on steady attendance
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                Sample showcase member stories
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {REVIEWS.map((review) => (
                <article
                  key={review.name}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#1E293B] bg-[#131A26]"
                >
                  <div className="h-1 w-full" style={RED_MICRO_STRIPE} aria-hidden="true" />
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-4 font-mono text-[11px]">
                        <span className="uppercase tracking-wider text-[#94A3B8]">
                          {review.statLabel}
                        </span>
                        <span className="rounded-full border border-[#EF4444]/40 bg-[#EF4444]/12 px-2.5 py-0.5 font-semibold text-[#F87171]">
                          {review.statValue}
                        </span>
                      </div>
                      <p className="mt-5 text-sm leading-relaxed text-[#E2E8F0]">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#1E293B] pt-4">
                      <p className="text-sm font-bold text-white">
                        {review.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#94A3B8]">
                        {review.profile}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Class Packs & Unlimited Memberships */}
        <section id="pricing" className="scroll-mt-16 border-b border-[#1E293B] bg-[#0D121A]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                  Pricing
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Class packs &amp; unlimited memberships
                </h2>
              </div>
              <p className="font-mono text-xs text-[#94A3B8]">
                No joining fee · GST included
              </p>
            </div>

            {/* Punchy Red-Bordered First Trial ₹299 CTA Band */}
            <div className="relative mt-10 overflow-hidden rounded-2xl border-2 border-[#EF4444] bg-[#160D11] shadow-[0_0_32px_-10px_rgba(239,68,68,0.6)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={RED_STRIPE_ACCENT}
              />
              <div className="relative flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EF4444] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                    New to Pulse
                  </span>
                  <div className="mt-3 flex flex-wrap items-baseline gap-3">
                    <h3 className="text-2xl font-extrabold text-white">
                      First Trial
                    </h3>
                    <span className="font-mono text-3xl font-bold text-[#F87171]">
                      ₹299
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#E2E8F0]">
                    One coached Boxing, HIIT, or Turf class. Hand wraps, loaner
                    gloves, towel &amp; shower included.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToTrial("Boxing", "First Trial (₹299)")}
                  className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#EF4444] px-7 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_24px_-4px_rgba(239,68,68,0.8)] transition-colors hover:bg-[#DC2626]"
                >
                  <span>Claim First Trial</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 4 Main Pack & Membership Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PACKS.map((pack) => (
                <div
                  key={pack.name}
                  className={`flex flex-col justify-between rounded-xl border p-6 ${
                    pack.highlight
                      ? "border-[#EF4444] border-t-4 border-t-[#EF4444] bg-[#19141A] shadow-[0_0_26px_-10px_rgba(239,68,68,0.5)]"
                      : "border-[#1E293B] bg-[#131A26]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-white">
                        {pack.name}
                      </h3>
                      {pack.highlight && (
                        <span className="rounded-full bg-[#EF4444] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                          Best Value
                        </span>
                      )}
                    </div>
                    <p className="mt-4 font-mono text-3xl font-bold text-white">
                      {pack.price}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                      {pack.perClass}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                      {pack.tagline}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#1E293B] pt-5">
                      {pack.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E2E8F0]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EF4444]"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToTrial("Boxing", pack.name)}
                    className={`mt-7 inline-flex min-h-[46px] w-full items-center justify-center rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                      pack.highlight
                        ? "bg-[#EF4444] text-white shadow-[0_0_20px_-6px_rgba(239,68,68,0.8)] hover:bg-[#DC2626]"
                        : "border border-[#2B3A52] bg-[#05070B] text-white hover:border-[#EF4444] hover:text-[#F87171]"
                    }`}
                  >
                    Select {pack.name.split(" ")[0]}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-[#1E293B] bg-[#131A26] p-5 text-xs text-[#94A3B8] sm:grid-cols-3 sm:gap-6">
              <div className="flex items-start gap-2.5">
                <Timer className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                <span>
                  <strong className="text-white">6-hr cancel rule:</strong>{" "}
                  Cancel early in one tap to keep your class credit.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                <span>
                  <strong className="text-white">Showers &amp; wraps:</strong>{" "}
                  Towels and loaner gloves always free; wraps ₹350 to own.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                <span>
                  <strong className="text-white">Easy pausing:</strong>{" "}
                  Freeze unlimited plans cleanly for travel or recovery.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ Accordion — Rounded Cards */}
        <section id="faq" className="scroll-mt-16 border-b border-[#1E293B] bg-[#05070B]">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
              Questions
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Frequently asked
            </h2>

            <div className="mt-8 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`overflow-hidden rounded-xl border transition-colors ${
                      isOpen
                        ? "border-[#EF4444]/70 bg-[#131A26]"
                        : "border-[#1E293B] bg-[#0D121A]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition-colors hover:bg-[#131A26] sm:px-6 sm:text-base"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#EF4444] text-white"
                            : "bg-[#192232] text-[#F87171]"
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#1E293B] bg-[#0B1018] px-5 py-4 text-sm leading-relaxed text-[#CBD5E1] sm:px-6">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Location, Hours, Parking, WhatsApp & First Trial Form */}
        <section id="location" className="scroll-mt-16 border-b border-[#1E293B] bg-[#0D121A]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
                    Visit the Studio
                  </span>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    100ft Road, Indiranagar
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    Just off the 12th Main junction on 100ft Road, a 6-minute
                    walk from Indiranagar Metro Station.
                  </p>

                  <div className="mt-7 space-y-5 border-t border-[#1E293B] pt-6">
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10">
                        <MapPin className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                          Address
                        </h3>
                        <p className="mt-1 text-sm text-[#CBD5E1]">
                          828, 100ft Road, Near 12th Main Junction, Indiranagar,
                          Bengaluru 560038
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10">
                        <Clock className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                          Class Hours
                        </h3>
                        <p className="mt-1 font-mono text-xs leading-relaxed text-[#CBD5E1]">
                          Mon – Fri: 06:00 AM — 09:30 PM
                          <br />
                          Sat: 07:30 AM — 01:00 PM · Sun: Closed (Deep clean)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10">
                        <Car className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                          Parking
                        </h3>
                        <p className="mt-1 text-sm text-[#CBD5E1]">
                          Two-wheeler bay directly out front. Side-street car
                          parking on 6th Cross &amp; 12th Main.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToTrial("Boxing", "First Trial (₹299)")}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#2B3A52] bg-[#131A26] px-5 text-xs font-bold uppercase tracking-wider text-white hover:border-[#EF4444]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                    <span>WhatsApp Desk (Demo)</span>
                  </button>
                  <a
                    href="tel:+918041209940"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#2B3A52] bg-[#131A26] px-5 text-xs font-bold uppercase tracking-wider text-white hover:border-white"
                  >
                    <Phone className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                    <span>Call (Placeholder)</span>
                  </a>
                </div>
              </div>

              {/* Working First Trial Form */}
              <div
                id="trial"
                className="scroll-mt-20 overflow-hidden rounded-2xl border border-[#1E293B] border-t-2 border-t-[#EF4444] bg-[#131A26] shadow-[0_0_30px_-14px_rgba(239,68,68,0.5)] lg:col-span-7"
              >
                <div className="h-1.5 w-full" style={RED_MICRO_STRIPE} aria-hidden="true" />
                <div className="p-6 sm:p-8">
                  <span className="inline-flex rounded-full bg-[#EF4444]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#F87171]">
                    First Visit
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold text-white">
                    Book your trial class.
                  </h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">
                    Hand wraps and loaner gloves are ready on arrival. Selected:{" "}
                    <span className="font-mono text-xs text-white">
                      {trialPlan}
                    </span>
                  </p>

                  {trialSent ? (
                    <div className="mt-6 rounded-xl border border-[#EF4444]/50 bg-[#05070B] p-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EF4444] text-white">
                        <Check className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h4 className="mt-4 text-lg font-bold text-white">
                        Trial pass requested (demo)
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {trialName}, your {trialFormat} request ({trialPlan}) is
                        logged for {trialPhone}. No payment charged in this demo.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setTrialName("");
                          setTrialPhone("");
                          setTrialSent(false);
                        }}
                        className="mt-5 inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#2B3A52] px-6 text-xs font-bold uppercase tracking-wider text-white hover:border-[#EF4444]"
                      >
                        Book another
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleTrialSubmit} className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="pulse-name"
                            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
                          >
                            Your name
                          </label>
                          <input
                            id="pulse-name"
                            type="text"
                            autoComplete="name"
                            value={trialName}
                            onChange={(e) => setTrialName(e.target.value)}
                            placeholder="Ananya Rao"
                            className="min-h-[48px] w-full rounded-xl border border-[#243044] bg-[#05070B] px-4 text-base text-white placeholder:text-[#55647B] focus:border-[#EF4444] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="pulse-phone"
                            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
                          >
                            Phone number
                          </label>
                          <input
                            id="pulse-phone"
                            type="tel"
                            autoComplete="tel"
                            value={trialPhone}
                            onChange={(e) => setTrialPhone(e.target.value)}
                            placeholder="+91 99001 44521"
                            className="min-h-[48px] w-full rounded-xl border border-[#243044] bg-[#05070B] px-4 text-base text-white placeholder:text-[#55647B] focus:border-[#EF4444] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                          Preferred format
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {(["Boxing", "HIIT", "Turf"] as const).map((fmt) => (
                            <button
                              key={fmt}
                              type="button"
                              onClick={() => setTrialFormat(fmt)}
                              className={`min-h-[46px] rounded-full border text-xs font-bold uppercase tracking-wider transition-all ${
                                trialFormat === fmt
                                  ? "border-[#EF4444] bg-[#EF4444] text-white shadow-[0_0_16px_-4px_rgba(239,68,68,0.75)]"
                                  : "border-[#243044] bg-[#05070B] text-[#94A3B8] hover:border-[#475569] hover:text-white"
                              }`}
                            >
                              {fmt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="pulse-plan"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
                        >
                          Pass option
                        </label>
                        <select
                          id="pulse-plan"
                          value={trialPlan}
                          onChange={(e) => setTrialPlan(e.target.value)}
                          className="min-h-[48px] w-full rounded-xl border border-[#243044] bg-[#05070B] px-4 text-base text-white focus:border-[#EF4444] focus:outline-none"
                        >
                          <option value="First Trial (₹299)">First Trial (₹299)</option>
                          <option value="5-Class Pack">5-Class Pack (₹2,200)</option>
                          <option value="10-Class Pack">10-Class Pack (₹3,900)</option>
                          <option value="Unlimited Monthly">Unlimited Monthly (₹4,800)</option>
                          <option value="Annual Unlimited">Annual Unlimited (₹44,000)</option>
                          {!trialPlan.startsWith("First Trial (") &&
                            ![
                              "5-Class Pack",
                              "10-Class Pack",
                              "Unlimited Monthly",
                              "Annual Unlimited",
                            ].includes(trialPlan) && (
                              <option value={trialPlan}>{trialPlan}</option>
                            )}
                        </select>
                      </div>

                      {trialError && (
                        <p className="text-xs font-semibold text-[#F87171]">{trialError}</p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#EF4444] px-8 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_24px_-6px_rgba(239,68,68,0.8)] transition-colors hover:bg-[#DC2626] sm:w-auto"
                      >
                        Claim trial spot
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. High-Voltage Midnight Footer */}
      <footer className="bg-[#05070B] pb-20 text-sm text-[#94A3B8]">
        <div className="h-1 w-full bg-gradient-to-r from-[#EF4444] via-[#DC2626] to-transparent" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#1E293B] pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-3 w-3 items-center justify-center rounded-full bg-[#EF4444] shadow-[0_0_12px_rgba(239,68,68,0.85)]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <span className="text-sm font-bold tracking-tight text-white">
                  Pulse <span className="font-semibold text-[#F87171]">Conditioning</span>
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
                Small-group boxing, HIIT, and 25m sled turf studio on 100ft
                Road, Indiranagar. Capped at 18 athletes per round.
              </p>
              <p className="mt-4 inline-flex rounded-full border border-[#1E293B] bg-[#0D121A] px-3 py-1 font-mono text-[10px] text-[#F87171]">
                828, 100ft Road, Indiranagar
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F87171]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white">
                Hours &amp; Desk
              </h3>
              <ul className="mt-4 space-y-2 font-mono text-xs text-[#94A3B8]">
                <li>Mon – Fri: 06:00 — 21:30</li>
                <li>Sat: 07:30 — 13:00</li>
                <li className="pt-2 text-white">+91 80 4120 9940 (Demo)</li>
                <li>desk@pulse-demo.in</li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white">
                Quick Start
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToTrial("Boxing", "First Trial (₹299)")}
                    className="transition-colors hover:text-[#F87171]"
                  >
                    Book Boxing Trial (₹299)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToTrial("HIIT", "First Trial (₹299)")}
                    className="transition-colors hover:text-[#F87171]"
                  >
                    Book HIIT Trial (₹299)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToTrial("Turf", "First Trial (₹299)")}
                    className="transition-colors hover:text-[#F87171]"
                  >
                    Book Turf Trial (₹299)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-[11px] text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:pr-44">
            <p>© 2026 Pulse Conditioning Studio · Showcase demo site.</p>
            <p className="font-mono text-[#94A3B8]">Indiranagar · Bengaluru 560038</p>
          </div>
        </div>
      </footer>

      <BackToPortfolio />
    </div>
  );
}
