"use client";

import { useState, useEffect } from "react";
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
  Dumbbell,
} from "lucide-react";
import { BackToPortfolio } from "@/components/BackToPortfolio";

interface FloorZone {
  index: string;
  name: string;
  summary: string;
  specs: string[];
  capacity: string;
}

interface EquipmentSpec {
  station: string;
  detail: string;
  qty: string;
  note: string;
}

interface TrainingBlock {
  id: "powerlifting" | "hypertrophy" | "strength-base" | "open-gym";
  label: string;
  title: string;
  summary: string;
  level: string;
  duration: string;
  frequency: string;
  focus: string;
  week: { day: string; session: string; detail: string }[];
}

interface Coach {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  credentials: string;
  background: string;
  focus: string;
  experience: string;
}

interface MemberStory {
  name: string;
  profile: string;
  timeline: string;
  quote: string;
  metricLabel: string;
  before: string;
  after: string;
}

interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  inclusions: string[];
  featured?: boolean;
  ctaLabel: string;
}

interface FaqItem {
  q: string;
  a: string;
}

const NAV_LINKS = [
  { href: "#facility", label: "Facility" },
  { href: "#programs", label: "Programs" },
  { href: "#coaches", label: "Coaches" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#location", label: "Location" },
];

const HERO_SPECS = [
  { value: "11,000 sq ft", label: "Warehouse floor" },
  { value: "14", label: "Competition racks" },
  { value: "Calibrated KG", label: "Steel plates" },
  { value: "05:00 — 23:00", label: "Mon – Sat hours" },
];

const FLOOR_NUMBERS = [
  { value: "11,000", unit: "sq ft", label: "Single-level concrete bay with 22 ft ceiling height" },
  { value: "14", unit: "racks", label: "Competition combo & 3x3 power racks, zero waiting" },
  { value: "3,200", unit: "kg", label: "Calibrated steel kilo plates plus bumper stock" },
  { value: "450", unit: "cap", label: "Active member ceiling to keep peak hours calm" },
];

const FLOOR_RULES = [
  "Put every plate back on the peg where it belongs, sorted by weight.",
  "Block and loose magnesium chalk are welcome at all four steel bowls.",
  "Keep tripods out of walkways and ask before filming anyone nearby.",
  "Control the eccentric on empty bars; deadlift jacks stay at platforms.",
];

const FLOOR_ZONES: FloorZone[] = [
  {
    index: "01",
    name: "Competition Squat & Bench",
    summary:
      "The centerpiece steel lane laid out for unobstructed sightlines, generous bar clearance, and competition-spec setup.",
    specs: [
      "14 heavy 3x3 steel power & combo racks with Westside hole spacing",
      "Eleiko-spec 29mm power bars with crisp center knurl",
      "Calibrated steel kg plates from 25kg down to 0.25kg change plates",
      "Competition fat pads, wide safety arms, and heavy nylon straps",
    ],
    capacity: "14 lifters simultaneously",
  },
  {
    index: "02",
    name: "Deadlift Platforms",
    summary:
      "Isolated heavy-pull zone built on oak inserts flanked by 40mm shock-absorbing rubber to dampen impact without bounce.",
    specs: [
      "8 full-width oak & 40mm rubber deadlift platforms",
      "Stiff power bars, whippy deadlift bars, and open trap bars",
      "Integrated band pegs, chains, and steel deadlift jacks",
      "Four chalk stations stocked daily with block and loose chalk",
    ],
    capacity: "8 platforms + warm-up pull",
  },
  {
    index: "03",
    name: "Dumbbell & Cable Wall",
    summary:
      "Complete hypertrophy and accessory hardware chosen for stable leverage and smooth steel-stack loading.",
    specs: [
      "Urethane dumbbells from 2.5 kg to 60 kg in 2.5 kg increments",
      "Dual heavy-stack adjustable cable columns & lat stations",
      "Belt squat, reverse hyper, 45° back raise & chest-supported row",
      "Heavy resistance bands, dipping belts, and adjustable benches",
    ],
    capacity: "Full accessory circuit",
  },
  {
    index: "04",
    name: "Locker, Shower & Mobility Bay",
    summary:
      "Built for lifters coming straight from work or heading back to Lower Parel offices without rushing.",
    specs: [
      "Full-height ventilated steel lockers with digital locks",
      "Hot rain showers, bath towels, and changing benches",
      "12m turf warm-up lane with foam rollers, lacrosse balls & dowels",
      "Chilled filtered water station and quiet stretching corner",
    ],
    capacity: "Men & women changing bays",
  },
];

const EQUIPMENT_LEDGER: EquipmentSpec[] = [
  {
    station: "Calibrated Plates",
    detail: "Color-coded competition steel kilos (25 kg to 0.25 kg)",
    qty: "3,200 kg",
    note: "Checked monthly on floor scale",
  },
  {
    station: "Power & Combo Racks",
    detail: "3x3 gauge steel racks with safety arms & strap safeties",
    qty: "14 units",
    note: "Westside bench hole spacing",
  },
  {
    station: "Deadlift Platforms",
    detail: "Oak center deck with 40mm dense rubber drop wings",
    qty: "8 decks",
    note: "Band pegs & jacks included",
  },
  {
    station: "Barbell Rack",
    detail: "29mm power, 27mm deadlift, SSB, Swiss & trap bars",
    qty: "28 bars",
    note: "Brushed and oiled weekly",
  },
  {
    station: "Chalk Stations",
    detail: "Freestanding steel bowls with block & loose chalk",
    qty: "4 bowls",
    note: "Complimentary on all passes",
  },
  {
    station: "Accessory Machines",
    detail: "Belt squat, reverse hyper, GHD, hack squat & cable wall",
    qty: "2.5 – 60 kg",
    note: "Full dumbbell run + heavy bands",
  },
];

const TRAINING_BLOCKS: TrainingBlock[] = [
  {
    id: "powerlifting",
    label: "Powerlifting",
    title: "Competition Squat, Bench & Deadlift",
    summary:
      "Four-day percentage and RPE progression built around technical consistency, pause work, and meet-ready peaking.",
    level: "Intermediate to competitive",
    duration: "75 — 105 min",
    frequency: "4 sessions / week",
    focus: "SBD totals, bar speed & command pauses",
    week: [
      { day: "Mon", session: "Primary Squat", detail: "Comp squat top set + back-offs, paused bench, belt squat" },
      { day: "Tue", session: "Primary Bench", detail: "Comp bench volume, chest-supported row, triceps & rear delts" },
      { day: "Thu", session: "Deadlift & Squat B", detail: "Comp deadlift, tempo squat, hamstring & trunk accessories" },
      { day: "Sat", session: "Heavy Singles & Accessories", detail: "Heavy bench / deadlift variation, upper back, recovery work" },
    ],
  },
  {
    id: "hypertrophy",
    label: "Hypertrophy",
    title: "High-Output Muscle Building",
    summary:
      "Structured upper/lower split combining compound barbell lifts with controlled cable, machine, and dumbbell volume.",
    level: "All levels (1+ yr ideal)",
    duration: "60 — 75 min",
    frequency: "4 — 5 sessions / week",
    focus: "Mechanical tension & progressive overload",
    week: [
      { day: "Mon", session: "Upper A — Press Focus", detail: "Incline barbell, weighted dip, chest-supported row, cable fly" },
      { day: "Tue", session: "Lower A — Quad Focus", detail: "Hack/belt squat, RDL, split squat, standing calf raise" },
      { day: "Thu", session: "Upper B — Back Focus", detail: "Weighted pull-up, overhead press, dumbbell row, arm supersets" },
      { day: "Fri", session: "Lower B — Hinge Focus", detail: "Trap bar deadlift, leg curl, reverse hyper, core bracing" },
    ],
  },
  {
    id: "strength-base",
    label: "Strength Base",
    title: "First-Year Barbell Foundations",
    summary:
      "Clear three-day linear progression for newer lifters learning squat, hinge, press, and pull mechanics under coach oversight.",
    level: "Beginners & returning lifters",
    duration: "55 — 65 min",
    frequency: "3 sessions / week",
    focus: "Safe bracing, depth & steady kg jumps",
    week: [
      { day: "Mon", session: "Full Body A", detail: "Goblet to barbell squat, bench press, dumbbell row, plank holds" },
      { day: "Wed", session: "Full Body B", detail: "Trap bar deadlift, overhead press, lat pulldown, split squat" },
      { day: "Fri", session: "Full Body C", detail: "Front/back squat, incline DB press, RDL, loaded farmer carry" },
      { day: "Sun", session: "Optional Mobility", detail: "25 min hip, ankle & thoracic prep on the warm-up turf" },
    ],
  },
  {
    id: "open-gym",
    label: "Open Gym",
    title: "Unrestricted Warehouse Floor Access",
    summary:
      "Train your own program on your schedule with full access to every rack, deadlift platform, specialty bar, and chalk bowl.",
    level: "Any experience level",
    duration: "No time limit",
    frequency: "7 days a week",
    focus: "Self-directed lifting, zero distractions",
    week: [
      { day: "05:00 — 08:30", session: "Early Crew Window", detail: "Quiet focused lifting, racks open, coffee spot nearby" },
      { day: "08:30 — 16:30", session: "Midday Calm Hours", detail: "Lowest floor occupancy; ideal for filming lifts & long prep" },
      { day: "17:00 — 21:00", session: "Evening Peak Window", detail: "All 14 racks active, coaching staff on floor for spotting" },
      { day: "Sun 07:00 — 20:00", session: "Sunday Open Floor", detail: "Long SBD sessions, mobility bay & unhurried accessory work" },
    ],
  },
];

const COACHES: Coach[] = [
  {
    name: "Siddharth Kulkarni",
    firstName: "Siddharth",
    initials: "SK",
    role: "Head Powerlifting Coach",
    credentials: "IPF-spec Meet Handler · 11 yrs coaching",
    background:
      "Former 83 kg national-level raw lifter with 40+ meet prep cycles coached across Mumbai and Pune. Runs our competition Squat/Bench/Deadlift blocks.",
    focus: "Barbell technique, peaking & game-day attempt selection",
    experience: "680 kg best total",
  },
  {
    name: "Neha Bhosale",
    firstName: "Neha",
    initials: "NB",
    role: "Strength & Hypertrophy Coach",
    credentials: "CSCS · Sports Nutrition Dip.",
    background:
      "Specializes in long-term strength building and body recomposition for working professionals training 3 to 4 days a week without burnout.",
    focus: "Hypertrophy programming, women's strength & joint longevity",
    experience: "8 yrs coaching",
  },
  {
    name: "Rohan Nair",
    firstName: "Rohan",
    initials: "RN",
    role: "Foundations & Mobility Coach",
    credentials: "FRC Mobility · Barbell Rehab",
    background:
      "Leads our Strength Base onboarding for newer lifters and helps desk-bound lifters build comfortable squat depth and pain-free pressing.",
    focus: "Beginner barbell mechanics, bracing & shoulder/hip mobility",
    experience: "6 yrs coaching",
  },
];

const MEMBER_STORIES: MemberStory[] = [
  {
    name: "Pranav J.",
    profile: "Product Designer, Lower Parel",
    timeline: "14 months at Iron District",
    quote:
      "I used to spend half my session waiting for the one squat rack at a commercial gym. Here I walk in at 6 AM, load calibrated plates, finish in 70 minutes, and get to work on time.",
    metricLabel: "Estimated SBD Total",
    before: "345 kg",
    after: "495 kg",
  },
  {
    name: "Aditi S.",
    profile: "Architect, Worli",
    timeline: "9 months with Coach Neha",
    quote:
      "I was intimidated by powerlifting warehouses before my tour. Nobody stares, everybody puts plates back, and the coaching on bracing took my deadlift past 100 kg cleanly.",
    metricLabel: "Conventional Deadlift",
    before: "60 kg",
    after: "112.5 kg",
  },
  {
    name: "Karan M.",
    profile: "Operations Lead, Dadar",
    timeline: "11 months open gym",
    quote:
      "Having stiff bars, proper benches that do not slip, and real chalk makes a bigger difference than any mirror wall. Best lifting environment in South Mumbai.",
    metricLabel: "Paused Bench Press",
    before: "82.5 kg",
    after: "115 kg",
  },
];

const PLANS: MembershipPlan[] = [
  {
    id: "day-pass",
    name: "Day Pass",
    price: "₹600",
    period: "single entry",
    tagline: "Test the floor, racks, and evening crowd before committing.",
    inclusions: [
      "Full floor access, 05:00 — 23:00",
      "Chalk, belt & specialty bars",
      "Day locker, hot shower & towel",
      "Redeemable against monthly plan within 7 days",
    ],
    ctaLabel: "Book day pass",
  },
  {
    id: "monthly",
    name: "Monthly",
    price: "₹3,500",
    period: "per month",
    tagline: "Flexible month-to-month access with zero lock-in contract.",
    inclusions: [
      "Unlimited 7-day lifting access",
      "All 14 racks & 8 deadlift platforms",
      "Chalk bar, bands & mobility bay",
      "Locker, hot showers & fresh towel",
      "1 complimentary form check session",
    ],
    featured: true,
    ctaLabel: "Join monthly",
  },
  {
    id: "6-months",
    name: "6 Months",
    price: "₹18,000",
    period: "₹3,000 / mo",
    tagline: "Half-year commitment for steady training blocks.",
    inclusions: [
      "Everything in Monthly plan",
      "One 14-day travel freeze included",
      "2 complimentary guest day passes",
      "Priority rack booking during peak hours",
      "Block review with floor coach",
    ],
    ctaLabel: "Enquire 6 months",
  },
  {
    id: "annual",
    name: "Annual",
    price: "₹32,000",
    period: "₹2,667 / mo",
    tagline: "Best rate for committed lifters training year-round.",
    inclusions: [
      "Everything in 6-Month plan",
      "Two 14-day travel freezes per year",
      "4 complimentary guest day passes",
      "Dedicated locker option (priority)",
      "Meet prep week access & handler consult",
    ],
    ctaLabel: "Enquire annual",
  },
];

const FAQS: FaqItem[] = [
  {
    q: "Is there parking available at Mathuradas Mill Compound?",
    a: "Yes. Two-wheeler parking is available right outside Shed 4, and paid four-wheeler compound parking is a 90-second walk inside the mill gates. Morning lifters before 08:30 almost always find immediate spots.",
  },
  {
    q: "Are showers, towels, and lockers included in the membership?",
    a: "Yes. Every pass — including the ₹600 day pass — includes ventilated digital day lockers, hot rain showers, and a fresh bath towel. Overnight dedicated lockers are available as a separate monthly add-on.",
  },
  {
    q: "I am an absolute beginner. Can I train at Iron District?",
    a: "Completely. About a third of our members came in never having squatted with a barbell. Start with a guided tour and our Strength Base onboarding so you learn bracing, rack height, and spotting safely before lifting solo.",
  },
  {
    q: "Do you offer personal coaching or powerlifting meet prep?",
    a: "Yes. Siddharth, Neha, and Rohan take limited 1-on-1 coaching and small-group programming rosters. Ask at the desk or choose a coach on this page to book an initial movement check and rate card.",
  },
  {
    q: "Can I freeze my membership while traveling or injured?",
    a: "6-Month plans include one 14-day freeze and Annual plans include two 14-day freezes at no charge. Medical pauses are handled case-by-case at the front desk with notice before your trip or recovery window.",
  },
  {
    q: "How crowded does the gym get during peak evening hours?",
    a: "Our busiest window is 18:30 to 20:30 Monday through Thursday. Because we cap active memberships at 450 and run 14 racks plus 8 deadlift platforms, waits longer than 5 minutes are rare. Midday and weekend mornings are very quiet.",
  },
];

const TIME_SLOTS = ["05:30 AM", "08:00 AM", "12:00 PM", "05:30 PM", "08:00 PM"];

export function IronDistrictClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeBlock, setActiveBlock] =
    useState<TrainingBlock["id"]>("powerlifting");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [bookingType, setBookingType] = useState<"day-pass" | "tour">("day-pass");
  const [selectedPlan, setSelectedPlan] = useState("Day Pass");
  const [date, setDate] = useState("2026-12-30");
  const [slot, setSlot] = useState(TIME_SLOTS[3]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const currentBlock =
    TRAINING_BLOCKS.find((b) => b.id === activeBlock) ?? TRAINING_BLOCKS[0];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  function openModal(
    type: "day-pass" | "tour",
    planName?: string,
    prefillNote?: string
  ) {
    setMobileMenuOpen(false);
    setBookingType(type);
    setSelectedPlan(
      planName ?? (type === "day-pass" ? "Day Pass" : "Warehouse Tour")
    );
    setNotes(prefillNote ?? "");
    setError("");
    setConfirmed(false);
    setModalOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    setConfirmed(true);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0C0C0E] text-[#F1EFEA]">
      {/* 1. Sticky Navbar + Mobile Drawer */}
      <header className="sticky top-0 z-40 border-b border-[#252529] bg-[#0C0C0E]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E05A2B]">
            <span className="h-5 w-1.5 bg-[#E05A2B]" aria-hidden="true" />
            <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#F1EFEA] sm:text-base">
              Iron District
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-xs font-medium uppercase tracking-widest text-[#9E9B93] lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 transition-colors hover:text-[#F1EFEA]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openModal("day-pass", "Day Pass")}
              className="hidden min-h-[44px] items-center justify-center bg-[#E05A2B] px-4 text-xs font-semibold uppercase tracking-wider text-[#0C0C0E] transition-colors hover:bg-[#EB6B3F] sm:inline-flex"
            >
              Book Day Pass
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="iron-mobile-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#252529] bg-[#121215] text-[#F1EFEA] transition-colors hover:border-[#F1EFEA] lg:hidden"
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
            id="iron-mobile-drawer"
            className="border-t border-[#252529] bg-[#0C0C0E] px-4 pb-5 pt-3 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#1D1D22]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-sm font-medium uppercase tracking-widest text-[#D8D5CD] transition-colors hover:text-[#E05A2B]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#6B6A6E]" aria-hidden="true" />
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => openModal("day-pass", "Day Pass")}
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center bg-[#E05A2B] px-5 text-xs font-semibold uppercase tracking-wider text-[#0C0C0E]"
            >
              Book Day Pass (₹600)
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {/* 2. Full-Bleed Edge-to-Edge Hero */}
        <section className="relative flex min-h-[82dvh] flex-col justify-between overflow-hidden border-b border-[#252529] bg-[#0C0C0E]">
          {/* Background image framed to showcase racks, chalk bowls & industrial lighting */}
          <img
            src="/images/iron-district.jpg"
            alt="Iron District Lower Parel warehouse floor lined with matte black power racks, calibrated plates, chalk bowls, and industrial overhead lamps"
            className="absolute inset-0 h-full w-full object-cover object-[58%_42%]"
          />

          {/* Directional atmospheric scrims preserving clarity of racks & lights on the right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E]/92 via-[#0C0C0E]/60 to-[#0C0C0E]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/25 to-[#0C0C0E]/40"
          />

          {/* Hero copy */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 border border-[#323238] bg-[#0C0C0E]/75 px-3 py-1.5 backdrop-blur-xs">
                <span className="h-1.5 w-1.5 bg-[#E05A2B]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8E5DE]">
                  Lower Parel, Mumbai · Est. 2019
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#F1EFEA] sm:text-6xl lg:text-[64px]">
                Built for heavy lifting.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#D8D5CD] sm:text-lg">
                A raw powerlifting and strength warehouse with 14 competition
                racks, calibrated kilo plates, and zero distractions. Chalk is
                welcome and racks stay open.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => openModal("day-pass", "Day Pass")}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-[#E05A2B] px-7 text-sm font-semibold uppercase tracking-wider text-[#0C0C0E] transition-colors hover:bg-[#EB6B3F]"
                >
                  <span>Book a Day Pass</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#pricing"
                  className="inline-flex min-h-[50px] items-center justify-center border border-[#47474F] bg-[#0C0C0E]/70 px-7 text-sm font-medium uppercase tracking-wider text-[#F1EFEA] backdrop-blur-xs transition-colors hover:border-[#F1EFEA] hover:bg-[#141418]"
                >
                  View Memberships
                </a>
              </div>
            </div>
          </div>

          {/* Pinned bottom spec bar */}
          <div className="relative z-10 border-t border-[#252529] bg-[#0C0C0E]/88 backdrop-blur-sm">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#252529] sm:grid-cols-4">
              {HERO_SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`px-4 py-4 sm:px-6 ${idx < 2 ? "border-b border-[#252529] sm:border-b-0" : ""}`}
                >
                  <p className="font-mono text-base font-medium text-[#F1EFEA] sm:text-lg">
                    {spec.value}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#A8A59E]">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Our Story / Why Serious Lifters Train Here */}
        <section className="border-b border-[#252529] bg-[#0C0C0E]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Our Story
                </p>
                <h2 className="mt-3 text-3xl font-bold uppercase leading-[1.06] tracking-tight text-[#F1EFEA] sm:text-4xl">
                  Built inside an old mill bay so you never wait for steel.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#B7B4AD] sm:text-base">
                  Iron District started when three lifters got tired of paying
                  Mumbai club fees for two wobbly racks, smooth chrome bars, and
                  rules against magnesium chalk. We leased Shed 4 inside
                  Mathuradas Mill Compound, bolted down fourteen 3x3 steel
                  racks, stocked calibrated steel kilos, and kept the room
                  simple.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#9E9B93] sm:text-base">
                  No loud sales pitches on the floor, no row of twenty
                  treadmills facing TV walls. Just clear aisle spacing, good
                  overhead lighting, reliable music, and lifters who respect the
                  work.
                </p>

                <div className="mt-8 border-t border-[#252529] pt-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                    House Rules
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {FLOOR_RULES.map((rule) => (
                      <li
                        key={rule}
                        className="flex items-start gap-2.5 text-sm text-[#D8D5CD]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E05A2B]"
                          aria-hidden="true"
                        />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-1 gap-px border border-[#252529] bg-[#252529] sm:grid-cols-2">
                  {FLOOR_NUMBERS.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col justify-between bg-[#121215] p-6 sm:p-7"
                    >
                      <div>
                        <p className="font-mono text-3xl font-medium text-[#F1EFEA] sm:text-4xl">
                          {item.value}
                        </p>
                        <p className="mt-1 font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                          {item.unit}
                        </p>
                      </div>
                      <p className="mt-5 text-sm leading-relaxed text-[#9E9B93]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-col gap-3 border border-[#252529] bg-[#121215] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#F1EFEA]">
                      Want to feel the knurl before joining?
                    </p>
                    <p className="mt-0.5 text-xs text-[#9E9B93]">
                      Walk-through tours run daily. Day passes credit back on monthly plans.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("tour", "Warehouse Tour")}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-[#323238] bg-[#18181D] px-5 text-xs font-semibold uppercase tracking-wider text-[#F1EFEA] transition-colors hover:border-[#E05A2B] hover:text-[#E05A2B]"
                  >
                    Book a Tour
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. The Floor & Equipment Zones */}
        <section id="facility" className="scroll-mt-16 border-b border-[#252529] bg-[#0F0F12]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  The Floor
                </p>
                <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-4xl">
                  Four zones, zero filler
                </h2>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#9E9B93]">
                Inspected weekly · Maintained in-house
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {FLOOR_ZONES.map((zone) => (
                <div
                  key={zone.index}
                  className="flex flex-col justify-between border border-[#252529] bg-[#121215] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#252529] pb-4">
                      <span className="font-mono text-xs text-[#E05A2B]">
                        ZONE {zone.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#9E9B93]">
                        {zone.capacity}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#F1EFEA]">
                      {zone.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8A59E]">
                      {zone.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {zone.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2.5 text-sm text-[#D8D5CD]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Hardware Spec Ledger */}
            <div className="mt-8 border border-[#252529] bg-[#121215]">
              <div className="hidden grid-cols-12 border-b border-[#252529] bg-[#17171B] px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-[#9E9B93] md:grid">
                <span className="col-span-3">Station</span>
                <span className="col-span-4">Hardware Specification</span>
                <span className="col-span-2">Stock</span>
                <span className="col-span-3">Floor Note</span>
              </div>
              <div className="divide-y divide-[#252529]">
                {EQUIPMENT_LEDGER.map((item) => (
                  <div
                    key={item.station}
                    className="grid grid-cols-1 gap-1.5 px-4 py-4 sm:px-5 md:grid-cols-12 md:items-center md:gap-4"
                  >
                    <p className="text-sm font-semibold text-[#F1EFEA] md:col-span-3">
                      {item.station}
                    </p>
                    <p className="text-sm text-[#B7B4AD] md:col-span-4">
                      {item.detail}
                    </p>
                    <p className="font-mono text-sm text-[#E05A2B] md:col-span-2">
                      {item.qty}
                    </p>
                    <p className="text-xs text-[#9E9B93] md:col-span-3">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Training Blocks & Open Gym Hours */}
        <section id="programs" className="scroll-mt-16 border-b border-[#252529] bg-[#0C0C0E]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Training Tracks
                </p>
                <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-4xl">
                  Programs &amp; open gym hours
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#9E9B93]">
                Follow one of our coached weekly blocks or bring your own sheet
                for unrestricted open lifting.
              </p>
            </div>

            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Training block selector"
              className="mt-8 flex gap-2 overflow-x-auto pb-1"
            >
              {TRAINING_BLOCKS.map((block) => (
                <button
                  key={block.id}
                  type="button"
                  role="tab"
                  aria-selected={activeBlock === block.id}
                  aria-controls={`panel-${block.id}`}
                  onClick={() => setActiveBlock(block.id)}
                  className={`min-h-[46px] shrink-0 border px-5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    activeBlock === block.id
                      ? "border-[#E05A2B] bg-[#E05A2B] text-[#0C0C0E]"
                      : "border-[#252529] bg-[#121215] text-[#A8A59E] hover:border-[#47474F] hover:text-[#F1EFEA]"
                  }`}
                >
                  {block.label}
                </button>
              ))}
            </div>

            {/* Active Tab Panel */}
            <div
              id={`panel-${currentBlock.id}`}
              role="tabpanel"
              className="mt-4 grid grid-cols-1 border border-[#252529] bg-[#121215] lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between border-b border-[#252529] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                    {currentBlock.label}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#F1EFEA]">
                    {currentBlock.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B7B4AD]">
                    {currentBlock.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#252529] pt-5 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9E9B93]">
                        Ideal level
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#F1EFEA]">
                        {currentBlock.level}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9E9B93]">
                        Duration
                      </dt>
                      <dd className="mt-1 font-mono text-sm text-[#F1EFEA]">
                        {currentBlock.duration}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9E9B93]">
                        Frequency
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#F1EFEA]">
                        {currentBlock.frequency}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9E9B93]">
                        Primary focus
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#F1EFEA]">
                        {currentBlock.focus}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openModal(
                      "tour",
                      `${currentBlock.label} Intro`,
                      `Interested in the ${currentBlock.label} block.`
                    )
                  }
                  className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#E05A2B] px-5 text-xs font-semibold uppercase tracking-wider text-[#0C0C0E] transition-colors hover:bg-[#EB6B3F] sm:w-auto"
                >
                  <span>Ask about {currentBlock.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="divide-y divide-[#252529] lg:col-span-7">
                {currentBlock.week.map((row) => (
                  <div
                    key={row.day}
                    className="grid grid-cols-1 gap-2 px-6 py-5 sm:grid-cols-12 sm:items-center sm:px-8"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-[#E05A2B] sm:col-span-3">
                      {row.day}
                    </p>
                    <div className="sm:col-span-9">
                      <p className="text-base font-semibold text-[#F1EFEA]">
                        {row.session}
                      </p>
                      <p className="mt-1 text-sm text-[#9E9B93]">{row.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Coaches */}
        <section id="coaches" className="scroll-mt-16 border-b border-[#252529] bg-[#0F0F12]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Coaching Staff
                </p>
                <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-4xl">
                  People who actually coach the lifts
                </h2>
              </div>
              <p className="text-sm text-[#9E9B93]">
                Available for 1-on-1 blocks, form checks &amp; meet handling.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {COACHES.map((coach) => (
                <div
                  key={coach.name}
                  className="flex flex-col justify-between border border-[#252529] bg-[#121215] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#252529] pb-5">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#323238] bg-[#1A1A1F] font-mono text-sm font-medium text-[#E05A2B]">
                          {coach.initials}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#F1EFEA]">
                            {coach.name}
                          </h3>
                          <p className="text-xs uppercase tracking-wider text-[#9E9B93]">
                            {coach.role}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#E05A2B]">
                      {coach.credentials}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#B7B4AD]">
                      {coach.background}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#252529] pt-4 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="uppercase tracking-wider text-[#9E9B93]">
                          Focus
                        </span>
                        <span className="text-right font-medium text-[#F1EFEA]">
                          {coach.focus}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="uppercase tracking-wider text-[#9E9B93]">
                          Benchmark
                        </span>
                        <span className="font-mono text-[#E05A2B]">
                          {coach.experience}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openModal(
                        "tour",
                        `Coach Consult — ${coach.firstName}`,
                        `Requesting coaching consult with ${coach.name}.`
                      )
                    }
                    className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#323238] bg-[#18181D] px-4 text-xs font-semibold uppercase tracking-wider text-[#F1EFEA] transition-colors hover:border-[#E05A2B] hover:bg-[#E05A2B] hover:text-[#0C0C0E]"
                  >
                    <span>Train with {coach.firstName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Member Results & Reviews */}
        <section id="results" className="scroll-mt-16 border-b border-[#252529] bg-[#0C0C0E]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Member Results
                </p>
                <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-4xl">
                  Consistent work on the platform
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A7872]">
                Sample showcase member stories
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {MEMBER_STORIES.map((story) => (
                <article
                  key={story.name}
                  className="flex flex-col justify-between border border-[#252529] bg-[#121215] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#252529] pb-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#9E9B93]">
                        {story.metricLabel}
                      </span>
                      <span className="font-mono text-xs text-[#E05A2B]">
                        {story.before} → {story.after}
                      </span>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#D8D5CD]">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#252529] pt-4">
                    <p className="text-sm font-semibold text-[#F1EFEA]">
                      {story.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9E9B93]">
                      {story.profile} · {story.timeline}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Membership Pricing */}
        <section id="pricing" className="scroll-mt-16 border-b border-[#252529] bg-[#0F0F12]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Transparent Rates
                </p>
                <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-4xl">
                  Membership plans
                </h2>
              </div>
              <p className="font-mono text-xs text-[#A8A59E]">
                No hidden joining fee · All prices include GST
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between border p-6 ${
                    plan.featured
                      ? "border-[#E05A2B] bg-[#161312]"
                      : "border-[#252529] bg-[#121215]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold uppercase tracking-wider text-[#F1EFEA]">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="bg-[#E05A2B] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#0C0C0E]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-4 font-mono text-3xl font-medium text-[#F1EFEA]">
                      {plan.price}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#9E9B93]">
                      {plan.period}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#A8A59E]">
                      {plan.tagline}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#252529] pt-5">
                      {plan.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8D5CD]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E05A2B]"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal("day-pass", plan.name)}
                    className={`mt-7 inline-flex min-h-[46px] w-full items-center justify-center text-xs font-semibold uppercase tracking-wider transition-colors ${
                      plan.featured
                        ? "bg-[#E05A2B] text-[#0C0C0E] hover:bg-[#EB6B3F]"
                        : "border border-[#323238] bg-[#18181D] text-[#F1EFEA] hover:border-[#F1EFEA]"
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border border-[#252529] bg-[#121215] p-5 text-xs text-[#A8A59E] sm:grid-cols-3 sm:gap-6">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                <span>
                  <strong className="text-[#F1EFEA]">Day pass credit:</strong>{" "}
                  Your ₹600 trial deducts directly if you join within 7 days.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                <span>
                  <strong className="text-[#F1EFEA]">Lockers &amp; towels:</strong>{" "}
                  Day lockers and towels free; overnight lockers ₹500/mo.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Dumbbell className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                <span>
                  <strong className="text-[#F1EFEA]">1-on-1 coaching:</strong>{" "}
                  Available separately from ₹1,200/session or monthly blocks.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ Accordion */}
        <section id="faq" className="scroll-mt-16 border-b border-[#252529] bg-[#0C0C0E]">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
              Questions
            </p>
            <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-4xl">
              Frequently asked
            </h2>

            <div className="mt-8 divide-y divide-[#252529] border border-[#252529] bg-[#121215]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#F1EFEA] transition-colors hover:bg-[#17171B] sm:px-6 sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#E05A2B] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#1D1D22] bg-[#0E0E11] px-5 py-4 text-sm leading-relaxed text-[#A8A59E] sm:px-6">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Location, Hours, Parking & Contact Strip */}
        <section id="location" className="scroll-mt-16 border-b border-[#252529] bg-[#0F0F12]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                    Find the Warehouse
                  </p>
                  <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-4xl">
                    Lower Parel, Mumbai
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8A59E]">
                    Inside Mathuradas Mill Compound, opposite Kamala Mills gate
                    and a 7-minute walk from Lower Parel Station (Western Line).
                  </p>

                  <div className="mt-8 space-y-5 border-t border-[#252529] pt-6">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F1EFEA]">
                          Address
                        </h3>
                        <p className="mt-1 text-sm text-[#B7B4AD]">
                          Shed 4, Mathuradas Mill Compound, NM Joshi Marg, Lower
                          Parel, Mumbai 400013
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F1EFEA]">
                          Opening Hours
                        </h3>
                        <p className="mt-1 font-mono text-xs leading-relaxed text-[#B7B4AD]">
                          Mon – Sat: 05:00 AM — 11:00 PM
                          <br />
                          Sunday: 07:00 AM — 08:00 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Car className="mt-0.5 h-5 w-5 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F1EFEA]">
                          Parking
                        </h3>
                        <p className="mt-1 text-sm text-[#B7B4AD]">
                          Dedicated bike bays outside Shed 4. Paid car parking
                          inside the mill compound gates.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openModal("day-pass", "Day Pass")}
                    className="inline-flex min-h-[46px] items-center justify-center bg-[#E05A2B] px-5 text-xs font-semibold uppercase tracking-wider text-[#0C0C0E] hover:bg-[#EB6B3F]"
                  >
                    Book Day Pass
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openModal(
                        "tour",
                        "WhatsApp Desk Callback",
                        "Requested WhatsApp callback (demo placeholder)."
                      )
                    }
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#323238] bg-[#121215] px-5 text-xs font-semibold uppercase tracking-wider text-[#F1EFEA] hover:border-[#F1EFEA]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#E05A2B]" aria-hidden="true" />
                    <span>WhatsApp Desk (Demo)</span>
                  </button>
                  <a
                    href="tel:+912240008821"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#323238] bg-[#121215] px-5 text-xs font-semibold uppercase tracking-wider text-[#F1EFEA] hover:border-[#F1EFEA]"
                  >
                    <Phone className="h-4 w-4 text-[#E05A2B]" aria-hidden="true" />
                    <span>Call (Placeholder)</span>
                  </a>
                </div>
              </div>

              {/* Minimalist dark address & map card */}
              <div className="flex flex-col justify-between border border-[#252529] bg-[#121215] p-6 sm:p-8 lg:col-span-6">
                <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border border-[#252529] bg-[#0C0C0E] p-5">
                  {/* Minimal street grid lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #323238 1px, transparent 1px), linear-gradient(to bottom, #323238 1px, transparent 1px)",
                      backgroundSize: "44px 44px",
                    }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="border border-[#323238] bg-[#121215] px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#9E9B93]">
                      19.0022° N, 72.8289° E
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#E05A2B]">
                      Shed 4
                    </span>
                  </div>

                  <div className="relative my-8 flex items-center justify-center">
                    <div className="flex items-center gap-3 border border-[#E05A2B] bg-[#121215]/95 px-4 py-2.5">
                      <span className="h-2.5 w-2.5 bg-[#E05A2B]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#F1EFEA]">
                          Iron District
                        </p>
                        <p className="font-mono text-[10px] text-[#A8A59E]">
                          Mathuradas Mill Compound
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#8C8982]">
                    <span>Lower Parel Stn · 7 min walk</span>
                    <span>Kamala Mills · 2 min walk</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-[#252529] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#F1EFEA]">
                      +91 22 4000 8821 (Demo)
                    </p>
                    <p className="font-mono text-xs text-[#9E9B93]">
                      desk@irondistrict-demo.in
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("tour", "Warehouse Tour")}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#323238] bg-[#18181D] px-5 text-xs font-semibold uppercase tracking-wider text-[#F1EFEA] hover:border-[#E05A2B]"
                  >
                    Schedule Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Full 4-Column Dark Footer */}
      <footer className="bg-[#09090B] pb-20 pt-14 text-sm text-[#9E9B93]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#1D1D22] pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-5 w-1.5 bg-[#E05A2B]" aria-hidden="true" />
                <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#F1EFEA]">
                  Iron District
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#9E9B93]">
                Raw powerlifting and strength warehouse in Lower Parel, Mumbai.
                Calibrated kilos, 14 steel racks, and a capped floor.
              </p>
              <p className="mt-4 font-mono text-[11px] text-[#7A7872]">
                Shed 4, Mathuradas Mill Compound
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#F1EFEA]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F1EFEA]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#F1EFEA]">
                Hours &amp; Desk
              </h3>
              <ul className="mt-4 space-y-2 font-mono text-xs text-[#9E9B93]">
                <li>Mon – Sat: 05:00 — 23:00</li>
                <li>Sun: 07:00 — 20:00</li>
                <li className="pt-2 text-[#B7B4AD]">+91 22 4000 8821 (Demo)</li>
                <li>desk@irondistrict-demo.in</li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#F1EFEA]">
                Start Lifting
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => openModal("day-pass", "Day Pass")}
                    className="transition-colors hover:text-[#E05A2B]"
                  >
                    Book a Day Pass (₹600)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal("tour", "Warehouse Tour")}
                    className="transition-colors hover:text-[#E05A2B]"
                  >
                    Schedule a Warehouse Tour
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      openModal(
                        "tour",
                        "Coaching Inquiry",
                        "Interested in personal coaching."
                      )
                    }
                    className="transition-colors hover:text-[#E05A2B]"
                  >
                    Meet the Coaching Staff
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-[11px] text-[#7A7872] sm:flex-row sm:items-center sm:justify-between sm:pr-44">
            <p>© 2026 Iron District Warehouse · Showcase demo site.</p>
            <p className="font-mono">Lower Parel · Mumbai 400013</p>
          </div>
        </div>
      </footer>

      {/* Day Pass / Tour Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/88 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="iron-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-md overflow-y-auto border border-[#323238] bg-[#121215] p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#252529] pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#E05A2B]">
                  Iron District · Lower Parel
                </p>
                <h2
                  id="iron-modal-title"
                  className="mt-1 text-lg font-bold text-[#F1EFEA]"
                >
                  {bookingType === "day-pass"
                    ? "Book a Day Pass"
                    : "Schedule a Tour"}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-[#9E9B93]">
                  Selected: {selectedPlan}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#252529] text-[#9E9B93] hover:border-[#F1EFEA] hover:text-[#F1EFEA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {confirmed ? (
              <div className="py-6">
                <div className="flex h-10 w-10 items-center justify-center bg-[#E05A2B] text-[#0C0C0E]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F1EFEA]">
                  Booking saved (demo)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8A59E]">
                  Request logged for <span className="text-[#F1EFEA]">{name}</span>{" "}
                  — {selectedPlan} on {date} at {slot}. This is a showcase demo,
                  no payment has been charged.
                </p>
                {notes && (
                  <p className="mt-2 font-mono text-xs text-[#9E9B93]">
                    Note: {notes}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center bg-[#E05A2B] text-sm font-semibold text-[#0C0C0E]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBookingType("day-pass")}
                    className={`min-h-[46px] border text-xs font-semibold uppercase tracking-wider ${
                      bookingType === "day-pass"
                        ? "border-[#E05A2B] bg-[#E05A2B] text-[#0C0C0E]"
                        : "border-[#252529] bg-[#0C0C0E] text-[#9E9B93]"
                    }`}
                  >
                    Day Pass
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingType("tour")}
                    className={`min-h-[46px] border text-xs font-semibold uppercase tracking-wider ${
                      bookingType === "tour"
                        ? "border-[#E05A2B] bg-[#E05A2B] text-[#0C0C0E]"
                        : "border-[#252529] bg-[#0C0C0E] text-[#9E9B93]"
                    }`}
                  >
                    Gym Tour
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="iron-name"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-[#9E9B93]"
                  >
                    Full name
                  </label>
                  <input
                    id="iron-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Siddharth Deshmukh"
                    className="min-h-[48px] w-full border border-[#252529] bg-[#0C0C0E] px-3.5 text-base text-[#F1EFEA] placeholder:text-[#5B5B61] focus:border-[#E05A2B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="iron-phone"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-[#9E9B93]"
                  >
                    Phone number
                  </label>
                  <input
                    id="iron-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 00412"
                    className="min-h-[48px] w-full border border-[#252529] bg-[#0C0C0E] px-3.5 text-base text-[#F1EFEA] placeholder:text-[#5B5B61] focus:border-[#E05A2B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="iron-date"
                      className="mb-1.5 block text-xs uppercase tracking-wider text-[#9E9B93]"
                    >
                      Date
                    </label>
                    <input
                      id="iron-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="min-h-[48px] w-full border border-[#252529] bg-[#0C0C0E] px-3 text-base text-[#F1EFEA] focus:border-[#E05A2B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="iron-slot"
                      className="mb-1.5 block text-xs uppercase tracking-wider text-[#9E9B93]"
                    >
                      Time slot
                    </label>
                    <select
                      id="iron-slot"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="min-h-[48px] w-full border border-[#252529] bg-[#0C0C0E] px-3 text-base text-[#F1EFEA] focus:border-[#E05A2B] focus:outline-none"
                    >
                      {TIME_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="iron-notes"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-[#9E9B93]"
                  >
                    Goal or note (optional)
                  </label>
                  <input
                    id="iron-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Powerlifting block, beginner tour, etc."
                    className="min-h-[48px] w-full border border-[#252529] bg-[#0C0C0E] px-3.5 text-base text-[#F1EFEA] placeholder:text-[#5B5B61] focus:border-[#E05A2B] focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs text-[#E05A2B]">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#E05A2B] text-sm font-semibold uppercase tracking-wider text-[#0C0C0E] transition-colors hover:bg-[#EB6B3F]"
                >
                  Confirm {bookingType === "day-pass" ? "Day Pass" : "Tour"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <BackToPortfolio />
    </div>
  );
}
