"use client";

import { useEffect, useState } from "react";
import { assetPath } from "@/lib/asset";
import {
  ArrowRight,
  Check,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  X,
} from "lucide-react";
import { BackToPortfolio } from "@/components/BackToPortfolio";

type ThermalMode = "neutral" | "heat" | "cold" | "balance";

interface CircuitStep {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  temp: string;
  tempChip: string;
  duration: string;
  breathing: string;
  firstTimer: string;
  description: string;
  whyHere: string;
  thermal: ThermalMode;
}

interface ClubZone {
  index: string;
  name: string;
  spec: string;
  description: string;
  details: string[];
  thermal: ThermalMode;
}

interface Coach {
  id: string;
  initials: string;
  name: string;
  role: string;
  experience: string;
  certs: string;
  focus: string;
  bio: string;
  thermal: ThermalMode;
}

interface MembershipPlan {
  id: string;
  name: string;
  subtitle: string;
  monthly: number;
  annualPerMonth: number;
  flat?: boolean;
  featured?: boolean;
  accent?: "teal" | "cedar";
  inclusions: string[];
  bookingPreset: string;
}

const NAV_LINKS = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#protocol", label: "Protocol" },
  { href: "#coaches", label: "Coaches" },
  { href: "#reviews", label: "Reviews" },
  { href: "#memberships", label: "Memberships" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Visit" },
];

const HERO_SPECS: { value: string; label: string; tone: ThermalMode }[] = [
  { value: "90°C Cedar Sauna", label: "Dry Finnish heat room", tone: "heat" },
  { value: "4°C Cold Plunge", label: "Ozone-filtered stone tubs", tone: "cold" },
  {
    value: "Strength & Mobility Floor",
    label: "4 racks · Concept2 · Turf",
    tone: "neutral",
  },
  { value: "06:00 — 22:00", label: "Open daily · Koregaon Park", tone: "neutral" },
];

const SCIENCE_POINTS: {
  metric: string;
  label: string;
  note: string;
  tone: ThermalMode;
}[] = [
  {
    metric: "~57 min / wk",
    label: "Heat exposure target",
    note: "Split across 3–4 short sauna rounds. Elevated heart rate supports circulation, relaxation, and sleep onset.",
    tone: "heat",
  },
  {
    metric: "~11 min / wk",
    label: "Cold immersion target",
    note: "Short deliberate plunges of 2–3 minutes help reduce perceived soreness and train calm nervous-system control.",
    tone: "cold",
  },
  {
    metric: "15 – 20 min",
    label: "Recommended buffer",
    note: "We advise skipping ice baths right after heavy hypertrophy lifts if muscle size is your sole target — sauna works great anytime.",
    tone: "heat",
  },
  {
    metric: "24/7 Ozone + UV",
    label: "Continuous water loop",
    note: "Cold plunge tubs filter their full volume every 8 minutes and are tested twice daily with logged readings posted outside.",
    tone: "cold",
  },
];

const CIRCUIT_STEPS: CircuitStep[] = [
  {
    id: "train",
    index: "01",
    shortTitle: "Train",
    title: "Strength & Conditioning Floor",
    temp: "21°C ambient",
    tempChip: "21°C",
    duration: "40 — 55 min",
    breathing: "Steady nasal recovery between working sets",
    firstTimer: "Follow a self-paced session or join a coached 6-person strength block.",
    description:
      "Start with honest physical work: compound barbell lifts, kettlebell carries, hip mobility, or zone-2 intervals on the Concept2 BikeErg and SkiErg.",
    whyHere:
      "Training first puts your muscles and heart rate in a primed state so the thermal contrast suite feels restorative rather than exhausting.",
    thermal: "neutral",
  },
  {
    id: "sauna",
    index: "02",
    shortTitle: "12 min Sauna",
    title: "Cedar Dry Sauna Round",
    temp: "88°C — 92°C dry",
    tempChip: "90°C",
    duration: "12 — 15 min",
    breathing: "Quiet nasal inhale, long unforced exhale",
    firstTimer: "Sit on the lower cedar bench for 8–10 minutes and hydrate before entering.",
    description:
      "Step into our dimly lit timber sauna after a quick warm shower. Dry heat warms skin temperature rapidly, loosens tight joints, and drops mental chatter.",
    whyHere:
      "Warming up tissues before entering cold water makes the transition controlled and widens the cardiovascular contrast effect.",
    thermal: "heat",
  },
  {
    id: "plunge",
    index: "03",
    shortTitle: "3 min Plunge",
    title: "Stone Cold Plunge Immersion",
    temp: "4°C (also 8°C beginner tub)",
    tempChip: "4°C",
    duration: "2 — 3 min",
    breathing: "Slow 4-second inhale, 6-second exhale through pursed lips",
    firstTimer: "Use the 8°C tub for 60–90 seconds. Keep hands above the water if easier.",
    description:
      "Lower smoothly into our matte black stone plunge pool up to the collarbone. The cold shock lasts roughly 20 seconds — settle your shoulders and let the breath slow down.",
    whyHere:
      "Deliberate cold immersion triggers a clean alertness response and pairs directly with heat to help calm inflammation after hard endurance or work weeks.",
    thermal: "cold",
  },
  {
    id: "rewarm",
    index: "04",
    shortTitle: "Breathwork & Re-Warm",
    title: "Natural Re-Warm & Tea Lounge",
    temp: "23°C quiet lounge",
    tempChip: "23°C",
    duration: "10 — 15 min",
    breathing: "Box breathing or 4–7–8 down-regulation cycle",
    firstTimer: "Always end a contrast circuit on cold water when chasing alertness, or sauna before late-night sleep.",
    description:
      "Sit wrapped in a dry waffle robe with mineral electrolytes or warm ginger-tulsi tea while your body naturally re-warms back to resting temperature.",
    whyHere:
      "Ending quietly without jumping straight back into traffic or phone notifications locks in the nervous-system reset you came for.",
    thermal: "balance",
  },
];

const CLUB_ZONES: ClubZone[] = [
  {
    index: "01",
    name: "Strength Floor",
    spec: "4 half racks · Capped at 12 lifters",
    description:
      "Everything needed for serious strength and conditioning without clutter: calibrated racks, bumper plates, trap bars, heavy kettlebells, and cardio ergs.",
    details: [
      "Concept2 RowErg, BikeErg & SkiErg line",
      "Cast-iron kettlebells 8 kg to 40 kg + sled lane",
      "Acoustic rubber flooring with natural courtyard view",
    ],
    thermal: "neutral",
  },
  {
    index: "02",
    name: "Cedar Sauna Suite",
    spec: "Seats 10 comfortably · 90°C dry",
    description:
      "Hand-built kiln-dried red cedar sauna with low warm-amber perimeter lighting, volcanic stones, and strict quiet-room etiquette during morning and evening hours.",
    details: [
      "Double-tiered timber benches for heat gradation",
      "Eucalyptus & birch essential-oil steam pours at 07:30 & 19:00",
      "Glass wall sightline keeping the suite airy and calm",
    ],
    thermal: "heat",
  },
  {
    index: "03",
    name: "Cold Plunge Baths",
    spec: "Two stone tubs · 4°C & 8°C",
    description:
      "Side-by-side custom basalt tubs so newcomers can build tolerance safely at 8°C while regulars use the 4°C deep plunge.",
    details: [
      "Continuous UV + ozone filtration and dual-daily checks",
      "Built-in submerged step for calm, controlled entry",
      "Adjacent handheld cool rinse shower & towel rail",
    ],
    thermal: "cold",
  },
  {
    index: "04",
    name: "Quiet Tea & Locker Lounge",
    spec: "Phone-free recovery zone",
    description:
      "Warm stone benches, soft towel service, herbal infusions, and clean rain showers designed so your reset doesn't end at the sauna door.",
    details: [
      "Complimentary waffle robe, bath towels & pool sandals",
      "Magnesium electrolyte station & warm ginger-tulsi tea",
      "Individual changing stalls & full shower amenities",
    ],
    thermal: "balance",
  },
];

const COACHES: Coach[] = [
  {
    id: "rohan",
    initials: "RK",
    name: "Rohan Kulkarni",
    role: "Head of Strength & Conditioning",
    experience: "10 years experience",
    certs: "CSCS · Marathon & Hybrid Coach",
    focus: "Barbell foundations & aerobic engine building",
    bio: "Guides runners, cyclists, and everyday lifters on pairing heavy strength days with smart thermal recovery instead of burning out mid-season.",
    thermal: "neutral",
  },
  {
    id: "meera",
    initials: "MD",
    name: "Meera Deshmukh",
    role: "Breathwork & Thermal Recovery Lead",
    experience: "7 years experience",
    certs: "Oxygen Advantage Certified · Former Physiotherapist",
    focus: "Nasal breathing, down-regulation & cold tolerance",
    bio: "Leads our morning and dusk contrast guidance. Specialises in helping nervous first-timers stay composed during their very first 90-second cold plunge.",
    thermal: "cold",
  },
  {
    id: "vikram",
    initials: "VN",
    name: "Vikramaditya Nair",
    role: "Mobility & Movement Specialist",
    experience: "8 years experience",
    certs: "FRCms · Kettlebell & Joint Durability",
    focus: "Hip/spine mobility & pain-free strength",
    bio: "Runs focused small-group mobility resets and helps members undo long office weeks with loaded stretching and deliberate breath pacing.",
    thermal: "heat",
  },
];

const MEMBER_REVIEWS = [
  {
    initials: "AD",
    name: "Aniket D., 36",
    profile: "Software Architect · Kalyani Nagar",
    tenure: "Member · 8 months",
    tone: "heat" as ThermalMode,
    headline: "Replaced two separate memberships and cut late-night stress.",
    quote:
      "Training hard at 6:30 AM and finishing with 12 minutes in the cedar sauna and 2 minutes cold has become the calmest 90 minutes of my week. Never feels crowded.",
  },
  {
    initials: "TP",
    name: "Tanvi P., 31",
    profile: "Half-Marathon Runner · Koregaon Park",
    tenure: "Member · 11 months",
    tone: "cold" as ThermalMode,
    headline: "First-timer in cold water — Meera got me to 3 minutes calmly.",
    quote:
      "I was genuinely nervous about 4°C water, so I started in the 8°C tub with slow exhales. Now my legs feel noticeably lighter during high-mileage weekends.",
  },
  {
    initials: "SM",
    name: "Sameer M., 44",
    profile: "Hospitality Founder · Boat Club Road",
    tenure: "Member · 6 months",
    tone: "neutral" as ThermalMode,
    headline: "Cleanest water, quietest locker room, zero gym ego.",
    quote:
      "Having fresh robes, proper filtered water, and no blasting club music makes it easy to walk in tired after work and walk out completely clear-headed.",
  },
];

const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "drop-in",
    name: "Recovery Drop-In",
    subtitle: "Single 75-minute contrast therapy pass",
    monthly: 900,
    annualPerMonth: 900,
    flat: true,
    accent: "cedar",
    inclusions: [
      "Full cedar sauna & dual cold plunge access",
      "Fresh towel, robe & pool sandals provided",
      "Electrolyte water & tea lounge access",
      "Valid once per booking · No membership needed",
    ],
    bookingPreset: "First-Timer Contrast Intro (60 min)",
  },
  {
    id: "recovery-only",
    name: "Recovery Only",
    subtitle: "Unlimited thermal suite & breathwork",
    monthly: 4200,
    annualPerMonth: 3500,
    accent: "cedar",
    inclusions: [
      "Unlimited 90°C cedar sauna & 4°C / 8°C plunges",
      "All guided morning & evening breathwork classes",
      "Towel, robe, sandals & tea lounge included",
      "Member guest pass once every quarter",
    ],
    bookingPreset: "Sauna + Cold Plunge (60 min)",
  },
  {
    id: "full-club",
    name: "Full Club",
    subtitle: "Strength floor plus complete recovery suite",
    monthly: 6800,
    annualPerMonth: 5600,
    featured: true,
    accent: "teal",
    inclusions: [
      "Unrestricted open strength & mobility floor",
      "Unlimited sauna, cold plunge & breathwork sessions",
      "Monthly mobility & strength check-in with coach",
      "Dedicated day locker, towel & robe service",
    ],
    bookingPreset: "Strength + Recovery Circuit (90 min)",
  },
  {
    id: "founding-dual",
    name: "Founding Dual",
    subtitle: "Two adults sharing one household membership",
    monthly: 11500,
    annualPerMonth: 9500,
    accent: "teal",
    inclusions: [
      "Full Club access for two named members",
      "Combined billing with zero joining fee",
      "Two complimentary guest passes each month",
      "Priority weekend recovery slot reservation",
    ],
    bookingPreset: "Strength + Recovery Circuit (90 min)",
  },
];

const SESSION_TYPES = [
  "Sauna + Cold Plunge (60 min)",
  "Guided Breathwork + Plunge (75 min)",
  "Strength + Recovery Circuit (90 min)",
  "First-Timer Contrast Intro (60 min)",
];

const RECOVERY_DAYS = ["Today", "Tomorrow", "Wed", "Thu", "Fri", "Sat"];

const RECOVERY_SLOTS = [
  { time: "06:30 AM", note: "Quiet" },
  { time: "08:00 AM", note: "3 spots" },
  { time: "12:30 PM", note: "Open" },
  { time: "05:30 PM", note: "2 spots" },
  { time: "07:00 PM", note: "4 spots" },
  { time: "08:30 PM", note: "Quiet" },
];

const FAQS = [
  {
    q: "What temperature is the cold plunge for beginners?",
    a: "We run two side-by-side basalt plunge tubs: one at 8°C specifically for first-timers and recovery beginners, and one at 4°C for experienced plungers. During your first visit a coach talks you through the opening 30 seconds of breathing so it stays calm and controlled.",
  },
  {
    q: "Are towels, robes, and sandals provided?",
    a: "Yes. Every membership and drop-in session includes two fresh bath towels, a dry waffle robe for the tea lounge, sanitised pool sandals, shower amenities, and unlimited electrolyte water. Just bring swimwear and training shoes if you plan to lift.",
  },
  {
    q: "Is there a gym-only tier or only recovery and full club access?",
    a: "We do not offer a standalone gym-only tier because our strength floor is intentionally capped to match recovery-club capacity. Members choose either Recovery Only (thermal suite + breathwork) or Full Club (strength floor + thermal suite).",
  },
  {
    q: "How are hygiene and water filtration maintained?",
    a: "Both plunge tubs run on continuous UV and ozone filtration loops, cycling the entire water volume every 8 minutes, paired with food-grade sanitation balancing. Water is tested twice daily (06:00 and 15:00) and a warm shower with soap is mandatory before entering either tub or the sauna.",
  },
  {
    q: "Is parking available at Lane 7, Koregaon Park?",
    a: "Yes. We have reserved basement car bays, shaded two-wheeler parking, and indoor bicycle racks directly inside the courtyard entrance off Lane 7. Most residents within Koregaon Park and Kalyani Nagar also walk or cycle over.",
  },
  {
    q: "Can I pause or cancel my membership if I travel?",
    a: "Monthly plans carry no annual lock-in and can be paused for 2 to 6 weeks per year for work travel or injury, or cancelled with 15 days notice prior to the next billing date. Annual plans include up to 60 days of complimentary freeze time.",
  },
];

const THERMAL_STYLES: Record<
  ThermalMode,
  {
    tabSelected: string;
    tabBadge: string;
    dot: string;
    panelBorder: string;
    panelSurface: string;
    metaText: string;
    tempBadge: string;
    leftRule: string;
    nextButton: string;
    zoneBorder: string;
    zoneDot: string;
    zoneSpec: string;
    zoneLabel: string;
    phaseLabel: string;
  }
> = {
  neutral: {
    tabSelected: "border-[#9BB8B6]! bg-[#142929]",
    tabBadge: "text-[#EDF6F5]",
    dot: "bg-[#9BB8B6]",
    panelBorder: "border-[#2B4E4E]!",
    panelSurface: "bg-gradient-to-br from-[#142929] via-[#102222] to-[#0F1F1F]",
    metaText: "text-[#9BB8B6]",
    tempBadge: "border-[#2B4E4E]! bg-[#0F1F1F] text-[#EDF6F5]",
    leftRule: "border-l-[#9BB8B6]!",
    nextButton:
      "border-[#C68B59]/55! bg-[#C68B59]/12 text-[#E0A875] hover:bg-[#C68B59] hover:text-[#081212]",
    zoneBorder: "border-[#1F3A3A]!",
    zoneDot: "bg-[#9BB8B6]",
    zoneSpec: "border-[#1F3A3A]! bg-[#081212] text-[#9BB8B6]",
    zoneLabel: "text-[#9BB8B6]",
    phaseLabel: "Prime & Move",
  },
  heat: {
    tabSelected:
      "border-[#C68B59]! bg-gradient-to-br from-[#C68B59]/22 via-[#1A211E] to-[#142929]",
    tabBadge: "text-[#E0A875]",
    dot: "bg-[#C68B59]",
    panelBorder: "border-[#C68B59]/75!",
    panelSurface:
      "bg-gradient-to-br from-[#C68B59]/18 via-[#142422] to-[#0F1F1F]",
    metaText: "text-[#E0A875]",
    tempBadge: "border-[#C68B59]/60! bg-[#C68B59]/18 text-[#E0A875]",
    leftRule: "border-l-[#C68B59]!",
    nextButton:
      "border-[#2DD4BF]/55! bg-[#2DD4BF]/12 text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#06201E]",
    zoneBorder: "border-[#C68B59]/45!",
    zoneDot: "bg-[#C68B59]",
    zoneSpec: "border-[#C68B59]/45! bg-[#C68B59]/12 text-[#E0A875]",
    zoneLabel: "text-[#E0A875]",
    phaseLabel: "Sauna Heat Phase",
  },
  cold: {
    tabSelected:
      "border-[#2DD4BF]! bg-gradient-to-br from-[#2DD4BF]/20 via-[#102828] to-[#142929]",
    tabBadge: "text-[#2DD4BF]",
    dot: "bg-[#2DD4BF]",
    panelBorder: "border-[#2DD4BF]/75!",
    panelSurface:
      "bg-gradient-to-br from-[#2DD4BF]/16 via-[#102929] to-[#0F1F1F]",
    metaText: "text-[#2DD4BF]",
    tempBadge: "border-[#2DD4BF]/60! bg-[#2DD4BF]/16 text-[#2DD4BF]",
    leftRule: "border-l-[#2DD4BF]!",
    nextButton:
      "border-[#C68B59]/50! bg-[#0F1F1F] text-[#EDF6F5] hover:border-[#2DD4BF]! hover:text-[#2DD4BF]",
    zoneBorder: "border-[#2DD4BF]/45!",
    zoneDot: "bg-[#2DD4BF]",
    zoneSpec: "border-[#2DD4BF]/45! bg-[#2DD4BF]/12 text-[#2DD4BF]",
    zoneLabel: "text-[#2DD4BF]",
    phaseLabel: "Cold Plunge Phase",
  },
  balance: {
    tabSelected:
      "border-[#2DD4BF]/65! bg-gradient-to-br from-[#C68B59]/14 via-[#122626] to-[#2DD4BF]/16",
    tabBadge: "text-[#2DD4BF]",
    dot: "bg-gradient-to-r from-[#C68B59] to-[#2DD4BF]",
    panelBorder: "border-[#2B5252]!",
    panelSurface:
      "bg-gradient-to-br from-[#C68B59]/10 via-[#122626] to-[#2DD4BF]/14",
    metaText: "text-[#2DD4BF]",
    tempBadge: "border-[#1F3A3A]! bg-[#0F1F1F] text-[#C7E0DE]",
    leftRule: "border-l-[#2DD4BF]!",
    nextButton:
      "border-[#1F3A3A]! bg-[#0F1F1F] text-[#EDF6F5] hover:border-[#2DD4BF]! hover:text-[#2DD4BF]",
    zoneBorder: "border-[#2B4E4E]!",
    zoneDot: "bg-gradient-to-r from-[#C68B59] to-[#2DD4BF]",
    zoneSpec: "border-[#1F3A3A]! bg-[#081212] text-[#C7E0DE]",
    zoneLabel: "text-[#2DD4BF]",
    phaseLabel: "Re-Warm & Breathwork",
  },
};

export function NordicRecoveryClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStepId, setActiveStepId] = useState(CIRCUIT_STEPS[1].id);
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Booking picker state
  const [sessionType, setSessionType] = useState(SESSION_TYPES[0]);
  const [day, setDay] = useState(RECOVERY_DAYS[1]);
  const [slot, setSlot] = useState(RECOVERY_SLOTS[3].time);
  const [preferredCoach, setPreferredCoach] = useState("Self-guided / any coach");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const activeStepIndex = CIRCUIT_STEPS.findIndex((s) => s.id === activeStepId);
  const activeStep = CIRCUIT_STEPS[activeStepIndex] ?? CIRCUIT_STEPS[0];
  const activeThermal = THERMAL_STYLES[activeStep.thermal];
  const nextStep = CIRCUIT_STEPS[(activeStepIndex + 1) % CIRCUIT_STEPS.length];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  function formatINR(value: number) {
    return `₹${value.toLocaleString("en-IN")}`;
  }

  function jumpToBooking(preset?: { session?: string; coach?: string }) {
    if (preset?.session) setSessionType(preset.session);
    if (preset?.coach) setPreferredCoach(preset.coach);
    setConfirmed(false);
    setError("");
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function handleBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    setConfirmed(true);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#081212] text-[#EDF6F5]">
      {/* 1. Sticky Navbar — Deep Pine Slate */}
      <header className="sticky top-0 z-40 border-b border-[#1F3A3A]! bg-[#081212]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
          >
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C68B59]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2DD4BF]" />
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#EDF6F5]">
              Stillness Athletic
            </span>
          </a>

          <nav
            className="hidden items-center gap-6 text-xs uppercase tracking-[0.14em] text-[#9BB8B6] lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#EDF6F5]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="hidden min-h-[44px] items-center justify-center rounded-full bg-[#2DD4BF] px-5 text-xs font-semibold uppercase tracking-wider text-[#06201E] transition-colors hover:bg-[#5EEAD4] sm:inline-flex"
            >
              Book Session
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="nordic-mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#1F3A3A]! bg-[#0F1F1F] text-[#EDF6F5] transition-colors hover:border-[#2DD4BF]! lg:hidden"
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
            id="nordic-mobile-menu"
            className="border-t border-[#1F3A3A]! bg-[#081212] lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-6xl flex-col divide-y divide-[#1F3A3A]! px-4 py-2 sm:px-6"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-sm uppercase tracking-[0.14em] text-[#C7E0DE] hover:text-[#EDF6F5]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                </a>
              ))}
              <div className="py-4">
                <a
                  href="#book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#2DD4BF] px-5 text-sm font-semibold text-[#06201E]"
                >
                  Book Recovery Session
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* 2. Full-Bleed Nordic Thermal Hero */}
        <section className="relative flex min-h-[82dvh] flex-col justify-between overflow-hidden border-b border-[#1F3A3A]!">
          <img
            src={assetPath("/images/nordic-recovery.jpg")}
            alt="Stillness Athletic dark red cedar dry sauna and matte black basalt cold-plunge tub with rising steam"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#081212] via-[#081212]/48 to-[#081212]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#081212]/90 via-[#081212]/38 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-4 pb-8 pt-24 sm:px-6 sm:pb-10 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#1F3A3A]! bg-[#081212]/75 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7E0DE]">
                  Lane 7, Koregaon Park · Pune
                </span>
                <span className="h-1 w-1 rounded-full bg-[#C68B59]" aria-hidden="true" />
                <span className="font-mono text-[11px] text-[#E0A875]">90°C</span>
                <span className="font-mono text-[11px] text-[#9BB8B6]">/</span>
                <span className="font-mono text-[11px] text-[#2DD4BF]">4°C</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tight text-[#EDF6F5] sm:text-5xl lg:text-6xl">
                Hard strength work, cedar heat, and cold water.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C7E0DE] sm:text-lg">
                A quiet club pairing a capped barbell floor with a 90°C dry
                sauna, dual filtered cold plunges, and guided breathwork under
                one roof.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#book"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2DD4BF] px-7 text-sm font-semibold text-[#06201E] transition-colors hover:bg-[#5EEAD4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                >
                  <span>Book Recovery Session</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#memberships"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#EDF6F5]/35! bg-[#081212]/55 px-7 text-sm font-medium text-[#EDF6F5] backdrop-blur-xs transition-colors hover:border-[#2DD4BF]! hover:text-[#2DD4BF]"
                >
                  View Memberships
                </a>
              </div>
            </div>

            {/* Rounded dual-thermal hero spec bar */}
            <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {HERO_SPECS.map((spec) => (
                <div
                  key={spec.value}
                  className={`rounded-2xl border bg-[#081212]/80 px-4 py-3.5 backdrop-blur-md sm:px-5 ${
                    spec.tone === "heat"
                      ? "border-[#C68B59]/45!"
                      : spec.tone === "cold"
                        ? "border-[#2DD4BF]/45!"
                        : "border-[#1F3A3A]!"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        spec.tone === "heat"
                          ? "bg-[#C68B59]"
                          : spec.tone === "cold"
                            ? "bg-[#2DD4BF]"
                            : "bg-[#9BB8B6]"
                      }`}
                      aria-hidden="true"
                    />
                    <p
                      className={`font-mono text-xs font-medium sm:text-sm ${
                        spec.tone === "heat"
                          ? "text-[#E0A875]"
                          : spec.tone === "cold"
                            ? "text-[#2DD4BF]"
                            : "text-[#EDF6F5]"
                      }`}
                    >
                      {spec.value}
                    </p>
                  </div>
                  <p className="mt-1 pl-4 text-xs text-[#9BB8B6]">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. The Philosophy — Deep Pine Slate */}
        <section
          id="philosophy"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#081212]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
                  The Philosophy
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#EDF6F5] sm:text-4xl">
                  Why train and recover under one roof.
                </h2>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#C7E0DE] sm:text-base">
                  <p>
                    Most gyms treat recovery as an afterthought — loud music,
                    rushed showers, and members driving straight back into Pune
                    traffic still wired from caffeine and heavy sets.
                  </p>
                  <p>
                    Strength training provides the signal; sleep, heat, cold,
                    and slow breathing govern how well you actually adapt to it.
                    Placing a serious barbell room twenty steps from a 90°C dry
                    sauna and 4°C plunge tubs removes the friction that keeps
                    people from doing both consistently.
                  </p>
                  <p>
                    No exaggerated biohacking claims or complicated gadgets —
                    just disciplined training, clean water, real timber heat,
                    and quiet space to reset.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                {SCIENCE_POINTS.map((item) => {
                  const isHeat = item.tone === "heat";
                  return (
                    <div
                      key={item.label}
                      className={`rounded-2xl border bg-[#0F1F1F] p-5 sm:p-6 ${
                        isHeat ? "border-[#C68B59]/40!" : "border-[#2DD4BF]/40!"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                          isHeat
                            ? "bg-[#C68B59]/18 text-[#E0A875]"
                            : "bg-[#2DD4BF]/16 text-[#2DD4BF]"
                        }`}
                      >
                        {isHeat ? "Heat" : "Cold"}
                      </span>
                      <p
                        className={`mt-3 font-mono text-xl font-medium ${
                          isHeat ? "text-[#E0A875]" : "text-[#2DD4BF]"
                        }`}
                      >
                        {item.metric}
                      </p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#EDF6F5]">
                        {item.label}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#9BB8B6]">
                        {item.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Contrast Therapy Protocol — Dual Thermal Interactive Circuit & Club Spaces */}
        <section
          id="protocol"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#0F1F1F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0A875]">
                  Contrast Therapy Protocol
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#EDF6F5] sm:text-4xl">
                  Walk through a standard circuit.
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#9BB8B6]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C68B59]/45! bg-[#C68B59]/12 px-3 py-1 text-[#E0A875]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C68B59]" aria-hidden="true" />
                  Sauna 90°C
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2DD4BF]/45! bg-[#2DD4BF]/12 px-3 py-1 text-[#2DD4BF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
                  Plunge 4°C
                </span>
              </div>
            </div>

            {/* Step Selector — Thermal Pills */}
            <div
              className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4"
              role="tablist"
              aria-label="Contrast therapy circuit steps"
            >
              {CIRCUIT_STEPS.map((step) => {
                const selected = step.id === activeStep.id;
                const style = THERMAL_STYLES[step.thermal];
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`circuit-tab-${step.id}`}
                    aria-selected={selected}
                    aria-controls={`circuit-panel-${step.id}`}
                    onClick={() => setActiveStepId(step.id)}
                    className={`min-h-[84px] rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                      selected
                        ? style.tabSelected
                        : "border-[#1F3A3A]! bg-[#081212] hover:border-[#2E5454]!"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 rounded-full ${style.dot}`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            selected ? style.tabBadge : "text-[#9BB8B6]"
                          }
                        >
                          {step.index}
                        </span>
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] ${
                          selected
                            ? style.tempBadge
                            : "border-[#1F3A3A]! text-[#9BB8B6]"
                        }`}
                      >
                        {step.tempChip}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-[#EDF6F5]">
                      {step.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Card — Visibly Shifts Between Warm Cedar & Glacial Ice Teal */}
            <div
              role="tabpanel"
              id={`circuit-panel-${activeStep.id}`}
              aria-labelledby={`circuit-tab-${activeStep.id}`}
              className={`mt-5 grid grid-cols-1 gap-8 rounded-2xl border p-6 transition-colors sm:p-8 lg:grid-cols-12 ${activeThermal.panelBorder} ${activeThermal.panelSurface}`}
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider ${activeThermal.tempBadge}`}
                  >
                    {activeThermal.phaseLabel}
                  </span>
                  <span className={activeThermal.metaText}>
                    Step {activeStep.index} of 04
                  </span>
                  <span className="text-[#4B7070]" aria-hidden="true">
                    ·
                  </span>
                  <span className={activeThermal.metaText}>
                    {activeStep.temp}
                  </span>
                  <span className="text-[#4B7070]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#C7E0DE]">{activeStep.duration}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-[#EDF6F5]">
                  {activeStep.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#C7E0DE]">
                  {activeStep.description}
                </p>
                <p
                  className={`mt-5 border-l-2 pl-4 text-xs leading-relaxed text-[#9BB8B6] ${activeThermal.leftRule}`}
                >
                  {activeStep.whyHere}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-[#1F3A3A]! pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <dl className="space-y-4 text-xs">
                  <div>
                    <dt
                      className={`font-mono uppercase tracking-wider ${activeThermal.metaText}`}
                    >
                      Breathing cue
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#EDF6F5]">
                      {activeStep.breathing}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#9BB8B6]">
                      First-timer note
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#C7E0DE]">
                      {activeStep.firstTimer}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setActiveStepId(nextStep.id)}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border px-5 text-xs font-semibold uppercase tracking-wider transition-colors sm:w-auto ${activeThermal.nextButton}`}
                >
                  <span>Next: {nextStep.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 4 Club Zones */}
            <div className="mt-16">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
                Club Spaces
              </p>
              <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#EDF6F5] sm:text-3xl">
                Four quiet zones under one roof.
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                {CLUB_ZONES.map((zone) => {
                  const style = THERMAL_STYLES[zone.thermal];
                  return (
                    <article
                      key={zone.index}
                      className={`rounded-2xl border bg-[#142929] p-6 sm:p-7 ${style.zoneBorder}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className={`font-medium ${style.zoneLabel}`}>
                          {zone.index}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] ${style.zoneSpec}`}
                        >
                          {zone.spec}
                        </span>
                      </div>
                      <h4 className="mt-4 text-xl font-semibold text-[#EDF6F5]">
                        {zone.name}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#9BB8B6]">
                        {zone.description}
                      </p>
                      <ul className="mt-5 space-y-2.5 border-t border-[#1F3A3A]! pt-4 text-xs text-[#C7E0DE]">
                        {zone.details.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${style.zoneDot}`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Specialists & Coaches — Deep Pine Slate */}
        <section
          id="coaches"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#081212]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
                  Specialists & Coaches
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#EDF6F5] sm:text-4xl">
                  Guidance without shouting.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#9BB8B6]">
                Strength coaches, a former physiotherapist, and breathwork
                specialists helping you push safely and recover deeply.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {COACHES.map((coach) => {
                const isHeat = coach.thermal === "heat";
                const isCold = coach.thermal === "cold";
                return (
                  <article
                    key={coach.id}
                    className={`flex flex-col justify-between rounded-2xl border bg-[#0F1F1F] p-6 sm:p-7 ${
                      isHeat
                        ? "border-[#C68B59]/40!"
                        : isCold
                          ? "border-[#2DD4BF]/40!"
                          : "border-[#1F3A3A]!"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-full border font-mono text-sm font-medium ${
                            isHeat
                              ? "border-[#C68B59]/55! bg-[#C68B59]/14 text-[#E0A875]"
                              : isCold
                                ? "border-[#2DD4BF]/55! bg-[#2DD4BF]/14 text-[#2DD4BF]"
                                : "border-[#2B4E4E]! bg-[#142929] text-[#EDF6F5]"
                          }`}
                          aria-hidden="true"
                        >
                          {coach.initials}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]">
                          {coach.experience}
                        </span>
                      </div>
                      <h3 className="mt-5 text-xl font-semibold text-[#EDF6F5]">
                        {coach.name}
                      </h3>
                      <p
                        className={`mt-0.5 text-sm font-medium ${
                          isHeat
                            ? "text-[#E0A875]"
                            : isCold
                              ? "text-[#2DD4BF]"
                              : "text-[#C7E0DE]"
                        }`}
                      >
                        {coach.role}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-[#9BB8B6]">
                        {coach.certs}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#C7E0DE]">
                        {coach.bio}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#1F3A3A]! pt-4">
                      <p className="font-mono text-[11px] text-[#9BB8B6]">
                        Focus: {coach.focus}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          jumpToBooking({
                            coach: coach.name,
                            session: "Guided Breathwork + Plunge (75 min)",
                          })
                        }
                        className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
                          isHeat
                            ? "border-[#C68B59]/55! text-[#E0A875] hover:bg-[#C68B59] hover:text-[#081212]"
                            : "border-[#2DD4BF]/50! text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#06201E]"
                        }`}
                      >
                        Book with {coach.name.split(" ")[0]}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Member Stories & Reviews — Frosted Spruce */}
        <section
          id="reviews"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#0F1F1F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0A875]">
                  Member Stories
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#EDF6F5] sm:text-4xl">
                  Built into real Pune routines.
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]">
                Sample showcase member reviews
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {MEMBER_REVIEWS.map((review) => {
                const isHeat = review.tone === "heat";
                const isCold = review.tone === "cold";
                return (
                  <article
                    key={review.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#1F3A3A]! bg-[#142929] p-6 sm:p-7"
                  >
                    <div>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                          isHeat
                            ? "bg-[#C68B59]/18 text-[#E0A875]"
                            : isCold
                              ? "bg-[#2DD4BF]/16 text-[#2DD4BF]"
                              : "bg-[#0F1F1F] text-[#C7E0DE]"
                        }`}
                      >
                        {review.tenure}
                      </span>
                      <h3 className="mt-4 text-lg font-semibold leading-snug text-[#EDF6F5]">
                        {review.headline}
                      </h3>
                      <blockquote className="mt-4 text-sm leading-relaxed text-[#C7E0DE]">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-[#1F3A3A]! pt-4">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs ${
                          isHeat
                            ? "border-[#C68B59]/45! bg-[#0F1F1F] text-[#E0A875]"
                            : isCold
                              ? "border-[#2DD4BF]/45! bg-[#0F1F1F] text-[#2DD4BF]"
                              : "border-[#2B4E4E]! bg-[#0F1F1F] text-[#C7E0DE]"
                        }`}
                        aria-hidden="true"
                      >
                        {review.initials}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#EDF6F5]">
                          {review.name}
                        </p>
                        <p className="text-xs text-[#9BB8B6]">{review.profile}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Memberships — Deep Pine Slate */}
        <section
          id="memberships"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#081212]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
                  Memberships
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#EDF6F5] sm:text-4xl">
                  Simple, transparent club rates.
                </h2>
              </div>

              <div
                className="inline-flex rounded-full border border-[#1F3A3A]! bg-[#0F1F1F] p-1"
                role="group"
                aria-label="Billing cycle"
              >
                <button
                  type="button"
                  onClick={() => setBilling("monthly")}
                  aria-pressed={billing === "monthly"}
                  className={`min-h-[44px] rounded-full px-5 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                    billing === "monthly"
                      ? "bg-[#2DD4BF] text-[#06201E]"
                      : "text-[#9BB8B6] hover:text-[#EDF6F5]"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling("annual")}
                  aria-pressed={billing === "annual"}
                  className={`min-h-[44px] rounded-full px-5 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                    billing === "annual"
                      ? "bg-[#2DD4BF] text-[#06201E]"
                      : "text-[#9BB8B6] hover:text-[#EDF6F5]"
                  }`}
                >
                  Annual (Save ~17%)
                </button>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MEMBERSHIP_PLANS.map((plan) => {
                const shownPrice =
                  plan.flat || billing === "monthly"
                    ? plan.monthly
                    : plan.annualPerMonth;
                const annualSavings =
                  !plan.flat && billing === "annual"
                    ? (plan.monthly - plan.annualPerMonth) * 12
                    : 0;
                const isCedar = plan.accent === "cedar";
                return (
                  <article
                    key={plan.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 ${
                      plan.featured
                        ? "border-[#2DD4BF]! bg-[#142929]"
                        : "border-[#1F3A3A]! bg-[#0F1F1F]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#EDF6F5]">
                          {plan.name}
                        </h3>
                        {plan.featured && (
                          <span className="rounded-full bg-[#2DD4BF] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#06201E]">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs text-[#9BB8B6]">
                        {plan.subtitle}
                      </p>

                      <p
                        className={`mt-5 font-mono text-3xl font-medium ${
                          plan.featured
                            ? "text-[#2DD4BF]"
                            : isCedar
                              ? "text-[#E0A875]"
                              : "text-[#EDF6F5]"
                        }`}
                      >
                        {formatINR(shownPrice)}
                      </p>
                      <p className="mt-1 min-h-[32px] font-mono text-[11px] text-[#9BB8B6]">
                        {plan.flat
                          ? "single visit · no renewal"
                          : billing === "annual"
                            ? `per month · billed annually (save ${formatINR(annualSavings)}/yr)`
                            : "per month · no annual lock-in"}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[#1F3A3A]! pt-5 text-xs text-[#C7E0DE]">
                        {plan.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isCedar ? "text-[#C68B59]" : "text-[#2DD4BF]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToBooking({ session: plan.bookingPreset })}
                      className={`mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                        plan.featured
                          ? "bg-[#2DD4BF] text-[#06201E] hover:bg-[#5EEAD4]"
                          : isCedar
                            ? "border border-[#C68B59]/55! text-[#E0A875] hover:bg-[#C68B59] hover:text-[#081212]"
                            : "border border-[#2B4E4E]! text-[#EDF6F5] hover:border-[#2DD4BF]! hover:text-[#2DD4BF]"
                      }`}
                    >
                      {plan.flat ? "Book drop-in" : "Try a session first"}
                    </button>
                  </article>
                );
              })}
            </div>

            <p className="mt-6 font-mono text-[11px] text-[#89A8A6]">
              All prices exclude 18% GST. Founding Dual pricing is limited to
              active households joining together.
            </p>
          </div>
        </section>

        {/* 8. Interactive Book Recovery Session Slot Picker — Frosted Spruce */}
        <section
          id="book"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#0F1F1F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
                  Session Booking
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#EDF6F5] sm:text-4xl">
                  Reserve a recovery slot.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C7E0DE]">
                  Capacity in the sauna and cold plunge suite is strictly capped
                  at six guests per time window so you never wait for a tub or
                  bench.
                </p>
                <ul className="mt-8 space-y-3 border-t border-[#1F3A3A]! pt-6 text-sm text-[#C7E0DE]">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <span>Robes, fresh towels, sandals & electrolytes included</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B59]"
                      aria-hidden="true"
                    />
                    <span>Bring swimwear (and shoes if using the strength floor)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <span>Arrive 10 minutes early for a quick rinse & check-in</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                {confirmed ? (
                  <div className="rounded-2xl border border-[#2DD4BF]! bg-[#142929] p-6 sm:p-8">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2DD4BF] text-[#06201E]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#EDF6F5]">
                      Session slot held (demo confirmation)
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C7E0DE]">
                      Thank you, {name}. This is a showcase booking preview — no
                      payment has been charged and no SMS will be dispatched.
                    </p>
                    <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#1F3A3A]! pt-5 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="uppercase tracking-wider text-[#9BB8B6]">
                          Session
                        </dt>
                        <dd className="mt-1 font-medium text-[#EDF6F5]">
                          {sessionType}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-[#9BB8B6]">
                          When
                        </dt>
                        <dd className="mt-1 font-mono text-[#2DD4BF]">
                          {day} · {slot}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-[#9BB8B6]">
                          Guidance
                        </dt>
                        <dd className="mt-1 font-medium text-[#EDF6F5]">
                          {preferredCoach}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-[#9BB8B6]">
                          Phone
                        </dt>
                        <dd className="mt-1 font-mono text-[#EDF6F5]">{phone}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setPhone("");
                        setConfirmed(false);
                      }}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#2B4E4E]! px-5 text-xs font-semibold uppercase tracking-wider text-[#EDF6F5] transition-colors hover:border-[#2DD4BF]! hover:text-[#2DD4BF]"
                    >
                      Change or book another
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleBooking}
                    className="space-y-5 rounded-2xl border border-[#1F3A3A]! bg-[#142929] p-5 sm:p-8"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="nordic-session"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]"
                        >
                          Session type
                        </label>
                        <select
                          id="nordic-session"
                          value={sessionType}
                          onChange={(e) => setSessionType(e.target.value)}
                          className="min-h-[48px] w-full rounded-xl border border-[#1F3A3A]! bg-[#081212] px-3.5 text-base text-[#EDF6F5] focus:border-[#2DD4BF]! focus:outline-none"
                        >
                          {SESSION_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="nordic-coach"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]"
                        >
                          Guidance preference
                        </label>
                        <select
                          id="nordic-coach"
                          value={preferredCoach}
                          onChange={(e) => setPreferredCoach(e.target.value)}
                          className="min-h-[48px] w-full rounded-xl border border-[#1F3A3A]! bg-[#081212] px-3.5 text-base text-[#EDF6F5] focus:border-[#2DD4BF]! focus:outline-none"
                        >
                          <option value="Self-guided / any coach">
                            Self-guided / any coach
                          </option>
                          {COACHES.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]">
                        Day
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {RECOVERY_DAYS.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDay(d)}
                            aria-pressed={day === d}
                            className={`min-h-[44px] rounded-full border px-4 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                              day === d
                                ? "border-[#2DD4BF]! bg-[#2DD4BF] font-semibold text-[#06201E]"
                                : "border-[#1F3A3A]! bg-[#081212] text-[#9BB8B6] hover:border-[#2DD4BF]/50! hover:text-[#EDF6F5]"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]">
                        Time slot
                      </span>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {RECOVERY_SLOTS.map((item) => (
                          <button
                            key={item.time}
                            type="button"
                            onClick={() => setSlot(item.time)}
                            aria-pressed={slot === item.time}
                            className={`flex min-h-[50px] flex-col items-center justify-center rounded-2xl border px-3 py-1.5 font-mono transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                              slot === item.time
                                ? "border-[#C68B59]! bg-[#C68B59] text-[#081212]"
                                : "border-[#1F3A3A]! bg-[#081212] text-[#EDF6F5] hover:border-[#2DD4BF]/50!"
                            }`}
                          >
                            <span className="text-xs font-semibold">
                              {item.time}
                            </span>
                            <span
                              className={`text-[10px] ${
                                slot === item.time
                                  ? "text-[#1F150C]"
                                  : "text-[#89A8A6]"
                              }`}
                            >
                              {item.note}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="nordic-name"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]"
                        >
                          Full name
                        </label>
                        <input
                          id="nordic-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Devika Joshi"
                          className="min-h-[48px] w-full rounded-xl border border-[#1F3A3A]! bg-[#081212] px-3.5 text-base text-[#EDF6F5] placeholder:text-[#63807E] focus:border-[#2DD4BF]! focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nordic-phone"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]"
                        >
                          Phone number
                        </label>
                        <input
                          id="nordic-phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98230 19844"
                          className="min-h-[48px] w-full rounded-xl border border-[#1F3A3A]! bg-[#081212] px-3.5 text-base text-[#EDF6F5] placeholder:text-[#63807E] focus:border-[#2DD4BF]! focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="text-sm font-medium text-[#E0A875]" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 border-t border-[#1F3A3A]! pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#2DD4BF] px-7 text-sm font-semibold text-[#06201E] transition-colors hover:bg-[#5EEAD4] sm:w-auto"
                      >
                        Hold {day} · {slot}
                      </button>
                      <p className="font-mono text-[11px] text-[#9BB8B6]">
                        Pay at desk · Demo preview form
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ Accordion — Deep Pine Slate */}
        <section
          id="faq"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#081212]"
        >
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
              Questions & Etiquette
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#EDF6F5] sm:text-4xl">
              Frequently asked before your first visit.
            </h2>

            <div className="mt-10 divide-y divide-[#1F3A3A]! rounded-2xl border border-[#1F3A3A]! bg-[#0F1F1F]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="px-5 sm:px-7">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`nordic-faq-${idx}`}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#EDF6F5] transition-colors hover:text-[#2DD4BF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <Minus
                          className="h-4 w-4 shrink-0 text-[#2DD4BF]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="h-4 w-4 shrink-0 text-[#9BB8B6]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        id={`nordic-faq-${idx}`}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#C7E0DE]"
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Location, Hours, Parking & WhatsApp CTA — Frosted Spruce */}
        <section
          id="visit"
          className="scroll-mt-16 border-b border-[#1F3A3A]! bg-[#0F1F1F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#1F3A3A]! bg-[#142929] p-6 sm:p-8 lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0A875]">
                  Location & Hours
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#EDF6F5] sm:text-3xl">
                  Lane 7, Koregaon Park, Pune.
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#1F3A3A]! pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]">
                        Address
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#EDF6F5]">
                        Plot 14, Lane 7, opposite Osho Teerth path,
                        <br />
                        Koregaon Park, Pune 411001
                      </p>
                      <p className="mt-2 text-xs text-[#9BB8B6]">
                        Quiet courtyard entry behind the bamboo wall
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B59]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9BB8B6]">
                        Daily Hours & Parking
                      </p>
                      <dl className="mt-1.5 space-y-1 font-mono text-xs text-[#EDF6F5]">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#9BB8B6]">Mon – Sun</dt>
                          <dd>06:00 — 22:00</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#9BB8B6]">Deep clean</dt>
                          <dd className="text-[#E0A875]">14:00 — 15:00</dd>
                        </div>
                      </dl>
                      <p className="mt-2 text-xs text-[#9BB8B6]">
                        Basement car bays, shaded scooters & bicycle racks
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#2DD4BF]/35! bg-[#081212] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
                    Front Desk (Demo Placeholder)
                  </p>
                  <h3 className="mt-2.5 text-xl font-semibold text-[#EDF6F5]">
                    Questions before stepping into the cold?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9BB8B6]">
                    Message the desk for current sauna pouring times, beginner
                    orientations, or Founding Dual availability. Contact info is a
                    showcase placeholder.
                  </p>
                </div>

                <div className="mt-7 space-y-3">
                  <a
                    href="tel:+919823000000"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#1F3A3A]! bg-[#0F1F1F] px-5 text-sm font-medium text-[#EDF6F5] transition-colors hover:border-[#C68B59]! hover:text-[#E0A875]"
                  >
                    <Phone className="h-4 w-4 text-[#C68B59]" aria-hidden="true" />
                    <span className="font-mono">+91 98230 00000</span>
                    <span className="text-xs text-[#9BB8B6]">(Demo)</span>
                  </a>
                  <a
                    href="https://wa.me/919823000000"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2DD4BF] px-5 text-sm font-semibold text-[#06201E] transition-colors hover:bg-[#5EEAD4]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Club Desk (Demo)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Full 4-Column Deep Pine Slate Footer */}
      <footer className="bg-[#060D0D] pb-24 pt-14 text-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#1F3A3A]! pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C68B59]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2DD4BF]" />
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#EDF6F5]">
                  Stillness Athletic
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#9BB8B6]">
                Strength floor, 90°C cedar dry sauna, dual cold plunge pools, and
                quiet breathwork club in Koregaon Park, Pune.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#2DD4BF]">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9BB8B6]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#EDF6F5]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#E0A875]">
                Memberships
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9BB8B6]">
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF6F5]"
                  >
                    Recovery Drop-In — ₹900
                  </a>
                </li>
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF6F5]"
                  >
                    Recovery Only — ₹4,200/mo
                  </a>
                </li>
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF6F5]"
                  >
                    Full Club — ₹6,800/mo
                  </a>
                </li>
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF6F5]"
                  >
                    Founding Dual — ₹11,500/mo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#EDF6F5]">
                Visit Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9BB8B6]">
                <li>Plot 14, Lane 7, Koregaon Park, Pune</li>
                <li className="font-mono">Daily · 06:00 — 22:00</li>
                <li className="font-mono">+91 98230 00000 (Demo)</li>
                <li className="font-mono">desk@stillness-demo.in</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 text-xs text-[#89A8A6] sm:flex-row sm:items-center sm:justify-between">
            <p>Stillness Athletic — Portfolio Showcase Concept</p>
            <p className="font-mono text-[11px]">
              Bookings, phone numbers & member reviews are illustrative demo data.
            </p>
          </div>
        </div>
      </footer>

      <BackToPortfolio />
    </div>
  );
}
