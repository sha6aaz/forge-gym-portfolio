"use client";

import { useEffect, useState } from "react";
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

interface CircuitStep {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  temp: string;
  duration: string;
  breathing: string;
  firstTimer: string;
  description: string;
  whyHere: string;
}

interface ClubZone {
  index: string;
  name: string;
  spec: string;
  description: string;
  details: string[];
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
}

interface MembershipPlan {
  id: string;
  name: string;
  subtitle: string;
  monthly: number;
  annualPerMonth: number;
  flat?: boolean;
  featured?: boolean;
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

const HERO_SPECS = [
  { value: "90°C Cedar Sauna", label: "Dry Finnish heat room" },
  { value: "4°C Cold Plunge", label: "Ozone-filtered stone tubs" },
  { value: "Strength & Mobility Floor", label: "4 racks · Concept2 · Turf" },
  { value: "06:00 — 22:00", label: "Open daily · Koregaon Park" },
];

const SCIENCE_POINTS = [
  {
    metric: "~57 min / wk",
    label: "Heat exposure target",
    note: "Split across 3–4 short sauna rounds. Elevated heart rate supports circulation, relaxation, and sleep onset.",
  },
  {
    metric: "~11 min / wk",
    label: "Cold immersion target",
    note: "Short deliberate plunges of 2–3 minutes help reduce perceived soreness and train calm nervous-system control.",
  },
  {
    metric: "15 – 20 min",
    label: "Recommended buffer",
    note: "We advise skipping ice baths right after heavy hypertrophy lifts if muscle size is your sole target — sauna works great anytime.",
  },
  {
    metric: "24/7 Ozone + UV",
    label: "Continuous water loop",
    note: "Cold plunge tubs filter their full volume every 8 minutes and are tested twice daily with logged readings posted outside.",
  },
];

const CIRCUIT_STEPS: CircuitStep[] = [
  {
    id: "train",
    index: "01",
    shortTitle: "Train",
    title: "Strength & Conditioning Floor",
    temp: "21°C ambient",
    duration: "40 — 55 min",
    breathing: "Steady nasal recovery between working sets",
    firstTimer: "Follow a self-paced session or join a coached 6-person strength block.",
    description:
      "Start with honest physical work: compound barbell lifts, kettlebell carries, hip mobility, or zone-2 intervals on the Concept2 BikeErg and SkiErg.",
    whyHere:
      "Training first puts your muscles and heart rate in a primed state so the thermal contrast suite feels restorative rather than exhausting.",
  },
  {
    id: "sauna",
    index: "02",
    shortTitle: "12 min Sauna",
    title: "Cedar Dry Sauna Round",
    temp: "88°C — 92°C dry",
    duration: "12 — 15 min",
    breathing: "Quiet nasal inhale, long unforced exhale",
    firstTimer: "Sit on the lower cedar bench for 8–10 minutes and hydrate before entering.",
    description:
      "Step into our dimly lit timber sauna after a quick warm shower. Dry heat warms skin temperature rapidly, loosens tight joints, and drops mental chatter.",
    whyHere:
      "Warming up tissues before entering cold water makes the transition controlled and widens the cardiovascular contrast effect.",
  },
  {
    id: "plunge",
    index: "03",
    shortTitle: "3 min Plunge",
    title: "Stone Cold Plunge Immersion",
    temp: "4°C (also 8°C beginner tub)",
    duration: "2 — 3 min",
    breathing: "Slow 4-second inhale, 6-second exhale through pursed lips",
    firstTimer: "Use the 8°C tub for 60–90 seconds. Keep hands above the water if easier.",
    description:
      "Lower smoothly into our matte black stone plunge pool up to the collarbone. The cold shock lasts roughly 20 seconds — settle your shoulders and let the breath slow down.",
    whyHere:
      "Deliberate cold immersion triggers a clean alertness response and pairs directly with heat to help calm inflammation after hard endurance or work weeks.",
  },
  {
    id: "rewarm",
    index: "04",
    shortTitle: "Breathwork & Re-Warm",
    title: "Natural Re-Warm & Tea Lounge",
    temp: "23°C quiet lounge",
    duration: "10 — 15 min",
    breathing: "Box breathing or 4–7–8 down-regulation cycle",
    firstTimer: "Always end a contrast circuit on cold water when chasing alertness, or sauna before late-night sleep.",
    description:
      "Sit wrapped in a dry waffle robe with mineral electrolytes or warm ginger-tulsi tea while your body naturally re-warms back to resting temperature.",
    whyHere:
      "Ending quietly without jumping straight back into traffic or phone notifications locks in the nervous-system reset you came for.",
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
  },
];

const MEMBER_REVIEWS = [
  {
    initials: "AD",
    name: "Aniket D., 36",
    profile: "Software Architect · Kalyani Nagar",
    tenure: "Member · 8 months",
    headline: "Replaced two separate memberships and cut late-night stress.",
    quote:
      "Training hard at 6:30 AM and finishing with 12 minutes in the cedar sauna and 2 minutes cold has become the calmest 90 minutes of my week. Never feels crowded.",
  },
  {
    initials: "TP",
    name: "Tanvi P., 31",
    profile: "Half-Marathon Runner · Koregaon Park",
    tenure: "Member · 11 months",
    headline: "First-timer in cold water — Meera got me to 3 minutes calmly.",
    quote:
      "I was genuinely nervous about 4°C water, so I started in the 8°C tub with slow exhales. Now my legs feel noticeably lighter during high-mileage weekends.",
  },
  {
    initials: "SM",
    name: "Sameer M., 44",
    profile: "Hospitality Founder · Boat Club Road",
    tenure: "Member · 6 months",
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

export function NordicRecoveryClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStepId, setActiveStepId] = useState(CIRCUIT_STEPS[0].id);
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
    <div className="min-h-screen overflow-x-hidden bg-[#0A0D0E] text-[#EDF0F1]">
      {/* 1. Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#1E2628] bg-[#0A0D0E]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968]"
          >
            <span className="h-2.5 w-2.5 bg-[#B08968]" aria-hidden="true" />
            <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[#EDF0F1]">
              Stillness Athletic
            </span>
          </a>

          <nav
            className="hidden items-center gap-6 text-xs uppercase tracking-widest text-[#94A0A4] lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#EDF0F1]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="hidden min-h-[44px] items-center justify-center bg-[#B08968] px-4 text-xs font-semibold uppercase tracking-wider text-[#0A0D0E] transition-colors hover:bg-[#C49C7B] sm:inline-flex"
            >
              Book Session
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="nordic-mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#1E2628] text-[#EDF0F1] transition-colors hover:border-[#B08968] lg:hidden"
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
            className="border-t border-[#1E2628] bg-[#0A0D0E] lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-6xl flex-col divide-y divide-[#1E2628] px-4 py-2 sm:px-6"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-sm uppercase tracking-widest text-[#C2CCCE] hover:text-[#EDF0F1]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#B08968]" aria-hidden="true" />
                </a>
              ))}
              <div className="py-4">
                <a
                  href="#book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#B08968] px-5 text-sm font-semibold text-[#0A0D0E]"
                >
                  Book Recovery Session
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* 2. Full-Bleed Edge-to-Edge Hero */}
        <section className="relative flex min-h-[82dvh] flex-col justify-between overflow-hidden border-b border-[#1E2628]">
          <img
            src="/images/nordic-recovery.jpg"
            alt="Stillness Athletic dark red cedar dry sauna and matte black basalt cold-plunge tub with rising steam"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Subtle atmospheric scrims leaving both cedar sauna and steaming stone cold-plunge bath dramatic */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A0D0E] via-[#0A0D0E]/38 to-[#0A0D0E]/28"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0A0D0E]/85 via-[#0A0D0E]/30 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-4 pb-10 pt-24 sm:px-6 sm:pb-12 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B08968]">
                Lane 7, Koregaon Park · Pune
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-[#EDF0F1] sm:text-5xl lg:text-6xl">
                Hard strength work, cedar heat, and cold water.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D0D8DA] sm:text-lg">
                A quiet club pairing a capped barbell floor with a 90°C dry
                sauna, dual filtered cold plunges, and guided breathwork under
                one roof.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#book"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#B08968] px-6 text-sm font-semibold text-[#0A0D0E] transition-colors hover:bg-[#C49C7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968]"
                >
                  <span>Book Recovery Session</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#memberships"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#EDF0F1]/40 bg-[#0A0D0E]/45 px-6 text-sm font-medium text-[#EDF0F1] backdrop-blur-xs transition-colors hover:border-[#EDF0F1] hover:bg-[#0A0D0E]/75"
                >
                  View Memberships
                </a>
              </div>
            </div>
          </div>

          {/* Pinned bottom spec strip */}
          <div className="relative z-10 border-t border-[#EDF0F1]/12 bg-[#0A0D0E]/85 backdrop-blur-sm">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[#1E2628] lg:grid-cols-4 lg:divide-y-0">
              {HERO_SPECS.map((spec) => (
                <div key={spec.value} className="px-4 py-4 sm:px-6">
                  <p className="font-mono text-sm font-medium text-[#B08968] sm:text-[15px]">
                    {spec.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#94A0A4]">{spec.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. The Philosophy / Why Train + Recover Under One Roof */}
        <section id="philosophy" className="scroll-mt-16 border-b border-[#1E2628]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                  The Philosophy
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1] sm:text-4xl">
                  Why train and recover under one roof.
                </h2>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#A8B4B8] sm:text-base">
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

              <div className="grid grid-cols-1 gap-px border border-[#1E2628] bg-[#1E2628] sm:grid-cols-2 lg:col-span-6">
                {SCIENCE_POINTS.map((item) => (
                  <div key={item.label} className="bg-[#0F1416] p-5 sm:p-6">
                    <p className="font-mono text-xl font-medium text-[#B08968]">
                      {item.metric}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#EDF0F1]">
                      {item.label}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#94A0A4]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Contrast Therapy Protocol (Interactive Circuit) & Club Spaces */}
        <section
          id="protocol"
          className="scroll-mt-16 border-b border-[#1E2628] bg-[#0D1113]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                  Contrast Therapy Protocol
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1] sm:text-4xl">
                  Walk through a standard circuit.
                </h2>
              </div>
              <p className="font-mono text-xs text-[#94A0A4]">
                Tap each stage · Repeat sauna/plunge 2–3 rounds
              </p>
            </div>

            {/* Step Selector */}
            <div
              className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4"
              role="tablist"
              aria-label="Contrast therapy circuit steps"
            >
              {CIRCUIT_STEPS.map((step) => {
                const selected = step.id === activeStep.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`circuit-tab-${step.id}`}
                    aria-selected={selected}
                    aria-controls={`circuit-panel-${step.id}`}
                    onClick={() => setActiveStepId(step.id)}
                    className={`min-h-[76px] border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968] ${
                      selected
                        ? "border-[#B08968] bg-[#141A1C]"
                        : "border-[#1E2628] bg-[#0A0D0E] hover:border-[#3A474B]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span
                        className={selected ? "text-[#B08968]" : "text-[#7A888C]"}
                      >
                        {step.index}
                      </span>
                      <span className="text-[#94A0A4]">{step.duration.split(" ")[0]}m</span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#EDF0F1]">
                      {step.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Card */}
            <div
              role="tabpanel"
              id={`circuit-panel-${activeStep.id}`}
              aria-labelledby={`circuit-tab-${activeStep.id}`}
              className="mt-4 grid grid-cols-1 gap-8 border border-[#1E2628] bg-[#101517] p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#B08968]">
                  <span>Step {activeStep.index} of 04</span>
                  <span className="text-[#3A474B]" aria-hidden="true">
                    /
                  </span>
                  <span>{activeStep.temp}</span>
                  <span className="text-[#3A474B]" aria-hidden="true">
                    /
                  </span>
                  <span>{activeStep.duration}</span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold text-[#EDF0F1]">
                  {activeStep.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#C2CCCE]">
                  {activeStep.description}
                </p>
                <p className="mt-4 border-l-2 border-[#B08968] pl-4 text-xs leading-relaxed text-[#94A0A4]">
                  {activeStep.whyHere}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-5 border-t border-[#1E2628] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <dl className="space-y-4 text-xs">
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#94A0A4]">
                      Breathing cue
                    </dt>
                    <dd className="mt-1 text-sm text-[#EDF0F1]">
                      {activeStep.breathing}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#94A0A4]">
                      First-timer note
                    </dt>
                    <dd className="mt-1 text-sm text-[#C2CCCE]">
                      {activeStep.firstTimer}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeStepIndex + 1) % CIRCUIT_STEPS.length;
                    setActiveStepId(CIRCUIT_STEPS[nextIdx].id);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#263033] px-4 text-xs font-semibold uppercase tracking-wider text-[#EDF0F1] transition-colors hover:border-[#B08968] hover:text-[#B08968] sm:w-auto"
                >
                  <span>
                    Next:{" "}
                    {
                      CIRCUIT_STEPS[(activeStepIndex + 1) % CIRCUIT_STEPS.length]
                        .shortTitle
                    }
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 4 Club Zones */}
            <div className="mt-16">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                Club Spaces
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#EDF0F1] sm:text-3xl">
                Four quiet zones under one roof.
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                {CLUB_ZONES.map((zone) => (
                  <article
                    key={zone.index}
                    className="border border-[#1E2628] bg-[#0A0D0E] p-6 sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#B08968]">{zone.index}</span>
                      <span className="text-[#94A0A4]">{zone.spec}</span>
                    </div>
                    <h4 className="mt-4 text-xl font-semibold text-[#EDF0F1]">
                      {zone.name}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A0A4]">
                      {zone.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#1E2628] pt-4 text-xs text-[#C2CCCE]">
                      {zone.details.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 bg-[#B08968]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Specialists & Coaches */}
        <section id="coaches" className="scroll-mt-16 border-b border-[#1E2628]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                  Specialists & Coaches
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1] sm:text-4xl">
                  Guidance without shouting.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#94A0A4]">
                Strength coaches, a former physiotherapist, and breathwork
                specialists helping you push safely and recover deeply.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {COACHES.map((coach) => (
                <article
                  key={coach.id}
                  className="flex flex-col justify-between border border-[#1E2628] bg-[#101517] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-12 w-12 items-center justify-center border border-[#B08968]/50 bg-[#141A1C] font-mono text-sm font-medium text-[#B08968]"
                        aria-hidden="true"
                      >
                        {coach.initials}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A0A4]">
                        {coach.experience}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-[#EDF0F1]">
                      {coach.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#B08968]">{coach.role}</p>
                    <p className="mt-3 font-mono text-[11px] text-[#94A0A4]">
                      {coach.certs}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#94A0A4]">
                      {coach.bio}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#1E2628] pt-4">
                    <p className="font-mono text-[11px] text-[#C2CCCE]">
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
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center border border-[#263033] px-4 text-xs font-semibold uppercase tracking-wider text-[#EDF0F1] transition-colors hover:border-[#B08968] hover:text-[#B08968]"
                    >
                      Book with {coach.name.split(" ")[0]}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Member Stories & Reviews */}
        <section
          id="reviews"
          className="scroll-mt-16 border-b border-[#1E2628] bg-[#0D1113]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                  Member Stories
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1] sm:text-4xl">
                  Built into real Pune routines.
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A0A4]">
                Sample showcase member reviews
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {MEMBER_REVIEWS.map((review) => (
                <article
                  key={review.name}
                  className="flex flex-col justify-between border border-[#1E2628] bg-[#0A0D0E] p-6"
                >
                  <div>
                    <p className="font-mono text-xs text-[#B08968]">
                      {review.tenure}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold leading-snug text-[#EDF0F1]">
                      {review.headline}
                    </h3>
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#94A0A4]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#1E2628] pt-4">
                    <span
                      className="flex h-9 w-9 items-center justify-center border border-[#263033] bg-[#101517] font-mono text-xs text-[#B08968]"
                      aria-hidden="true"
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#EDF0F1]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#94A0A4]">{review.profile}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Memberships (Interactive Monthly / Annual Toggle) */}
        <section id="memberships" className="scroll-mt-16 border-b border-[#1E2628]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                  Memberships
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1] sm:text-4xl">
                  Simple, transparent club rates.
                </h2>
              </div>

              <div
                className="inline-flex border border-[#1E2628] bg-[#101517] p-1"
                role="group"
                aria-label="Billing cycle"
              >
                <button
                  type="button"
                  onClick={() => setBilling("monthly")}
                  aria-pressed={billing === "monthly"}
                  className={`min-h-[44px] px-4 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968] ${
                    billing === "monthly"
                      ? "bg-[#B08968] text-[#0A0D0E]"
                      : "text-[#94A0A4] hover:text-[#EDF0F1]"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling("annual")}
                  aria-pressed={billing === "annual"}
                  className={`min-h-[44px] px-4 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968] ${
                    billing === "annual"
                      ? "bg-[#B08968] text-[#0A0D0E]"
                      : "text-[#94A0A4] hover:text-[#EDF0F1]"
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
                return (
                  <article
                    key={plan.id}
                    className={`flex flex-col justify-between border p-6 ${
                      plan.featured
                        ? "border-[#B08968] bg-[#141A1C]"
                        : "border-[#1E2628] bg-[#101517]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#EDF0F1]">
                          {plan.name}
                        </h3>
                        {plan.featured && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#B08968]">
                            Most chosen
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#94A0A4]">
                        {plan.subtitle}
                      </p>

                      <p className="mt-5 font-mono text-3xl font-medium text-[#EDF0F1]">
                        {formatINR(shownPrice)}
                      </p>
                      <p className="mt-1 min-h-[32px] font-mono text-[11px] text-[#94A0A4]">
                        {plan.flat
                          ? "single visit · no renewal"
                          : billing === "annual"
                            ? `per month · billed annually (save ${formatINR(annualSavings)}/yr)`
                            : "per month · no annual lock-in"}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[#1E2628] pt-5 text-xs text-[#C2CCCE]">
                        {plan.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08968]"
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
                      className={`mt-7 inline-flex min-h-[44px] w-full items-center justify-center text-xs font-semibold uppercase tracking-wider transition-colors ${
                        plan.featured
                          ? "bg-[#B08968] text-[#0A0D0E] hover:bg-[#C49C7B]"
                          : "border border-[#263033] text-[#EDF0F1] hover:border-[#B08968] hover:text-[#B08968]"
                      }`}
                    >
                      {plan.flat ? "Book drop-in" : "Try a session first"}
                    </button>
                  </article>
                );
              })}
            </div>

            <p className="mt-6 font-mono text-[11px] text-[#7E8D91]">
              All prices exclude 18% GST. Founding Dual pricing is limited to
              active households joining together.
            </p>
          </div>
        </section>

        {/* 8. Interactive Book Recovery Session Slot Picker */}
        <section
          id="book"
          className="scroll-mt-16 border-b border-[#1E2628] bg-[#0D1113]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                  Session Booking
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1] sm:text-4xl">
                  Reserve a recovery slot.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#94A0A4]">
                  Capacity in the sauna and cold plunge suite is strictly capped
                  at six guests per time window so you never wait for a tub or
                  bench.
                </p>
                <ul className="mt-8 space-y-3 border-t border-[#1E2628] pt-6 text-sm text-[#C2CCCE]">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B08968]"
                      aria-hidden="true"
                    />
                    <span>Robes, fresh towels, sandals & electrolytes included</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B08968]"
                      aria-hidden="true"
                    />
                    <span>Bring swimwear (and shoes if using the strength floor)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B08968]"
                      aria-hidden="true"
                    />
                    <span>Arrive 10 minutes early for a quick rinse & check-in</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                {confirmed ? (
                  <div className="border border-[#B08968] bg-[#101517] p-6 sm:p-8">
                    <div className="flex h-9 w-9 items-center justify-center bg-[#B08968] text-[#0A0D0E]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#EDF0F1]">
                      Session slot held (demo confirmation)
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A0A4]">
                      Thank you, {name}. This is a showcase booking preview — no
                      payment has been charged and no SMS will be dispatched.
                    </p>
                    <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#1E2628] pt-5 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="uppercase tracking-wider text-[#94A0A4]">
                          Session
                        </dt>
                        <dd className="mt-1 font-medium text-[#EDF0F1]">
                          {sessionType}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-[#94A0A4]">
                          When
                        </dt>
                        <dd className="mt-1 font-mono text-[#EDF0F1]">
                          {day} · {slot}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-[#94A0A4]">
                          Guidance
                        </dt>
                        <dd className="mt-1 font-medium text-[#EDF0F1]">
                          {preferredCoach}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-[#94A0A4]">
                          Phone
                        </dt>
                        <dd className="mt-1 font-mono text-[#EDF0F1]">{phone}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setPhone("");
                        setConfirmed(false);
                      }}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#263033] px-5 text-xs font-semibold uppercase tracking-wider text-[#EDF0F1] transition-colors hover:border-[#B08968]"
                    >
                      Change or book another
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleBooking}
                    className="space-y-5 border border-[#1E2628] bg-[#101517] p-5 sm:p-8"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="nordic-session"
                          className="mb-2 block text-xs uppercase tracking-wider text-[#94A0A4]"
                        >
                          Session type
                        </label>
                        <select
                          id="nordic-session"
                          value={sessionType}
                          onChange={(e) => setSessionType(e.target.value)}
                          className="min-h-[48px] w-full border border-[#263033] bg-[#0A0D0E] px-3.5 text-base text-[#EDF0F1] focus:border-[#B08968] focus:outline-none"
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
                          className="mb-2 block text-xs uppercase tracking-wider text-[#94A0A4]"
                        >
                          Guidance preference
                        </label>
                        <select
                          id="nordic-coach"
                          value={preferredCoach}
                          onChange={(e) => setPreferredCoach(e.target.value)}
                          className="min-h-[48px] w-full border border-[#263033] bg-[#0A0D0E] px-3.5 text-base text-[#EDF0F1] focus:border-[#B08968] focus:outline-none"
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
                      <span className="mb-2 block text-xs uppercase tracking-wider text-[#94A0A4]">
                        Day
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {RECOVERY_DAYS.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDay(d)}
                            aria-pressed={day === d}
                            className={`min-h-[44px] border px-4 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968] ${
                              day === d
                                ? "border-[#B08968] bg-[#B08968] font-medium text-[#0A0D0E]"
                                : "border-[#263033] bg-[#0A0D0E] text-[#94A0A4] hover:border-[#4B5A5E]"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="mb-2 block text-xs uppercase tracking-wider text-[#94A0A4]">
                        Time slot
                      </span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {RECOVERY_SLOTS.map((item) => (
                          <button
                            key={item.time}
                            type="button"
                            onClick={() => setSlot(item.time)}
                            aria-pressed={slot === item.time}
                            className={`flex min-h-[48px] flex-col items-center justify-center border px-3 py-1.5 font-mono transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968] ${
                              slot === item.time
                                ? "border-[#EDF0F1] bg-[#EDF0F1] text-[#0A0D0E]"
                                : "border-[#263033] bg-[#0A0D0E] text-[#EDF0F1] hover:border-[#4B5A5E]"
                            }`}
                          >
                            <span className="text-xs font-medium">
                              {item.time}
                            </span>
                            <span
                              className={`text-[10px] ${
                                slot === item.time
                                  ? "text-[#2E383B]"
                                  : "text-[#839296]"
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
                          className="mb-2 block text-xs uppercase tracking-wider text-[#94A0A4]"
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
                          className="min-h-[48px] w-full border border-[#263033] bg-[#0A0D0E] px-3.5 text-base text-[#EDF0F1] placeholder:text-[#576468] focus:border-[#B08968] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nordic-phone"
                          className="mb-2 block text-xs uppercase tracking-wider text-[#94A0A4]"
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
                          className="min-h-[48px] w-full border border-[#263033] bg-[#0A0D0E] px-3.5 text-base text-[#EDF0F1] placeholder:text-[#576468] focus:border-[#B08968] focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="text-sm text-[#B08968]" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#B08968] px-6 text-sm font-semibold text-[#0A0D0E] transition-colors hover:bg-[#C49C7B] sm:w-auto"
                      >
                        Hold {day} · {slot}
                      </button>
                      <p className="font-mono text-[11px] text-[#94A0A4]">
                        Pay at desk · Demo preview form
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ Accordion */}
        <section id="faq" className="scroll-mt-16 border-b border-[#1E2628]">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
              Questions & Etiquette
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1] sm:text-4xl">
              Frequently asked before your first visit.
            </h2>

            <div className="mt-10 divide-y divide-[#1E2628] border-y border-[#1E2628]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`nordic-faq-${idx}`}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#EDF0F1] transition-colors hover:text-[#B08968] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08968]"
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <Minus
                          className="h-4 w-4 shrink-0 text-[#B08968]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="h-4 w-4 shrink-0 text-[#94A0A4]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        id={`nordic-faq-${idx}`}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#94A0A4]"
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

        {/* 10. Location, Hours, Parking & WhatsApp CTA */}
        <section
          id="visit"
          className="scroll-mt-16 border-b border-[#1E2628] bg-[#0D1113]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="border border-[#1E2628] bg-[#0A0D0E] p-6 sm:p-8 lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                  Location & Hours
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#EDF0F1] sm:text-3xl">
                  Lane 7, Koregaon Park, Pune.
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#1E2628] pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B08968]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#94A0A4]">
                        Address
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#EDF0F1]">
                        Plot 14, Lane 7, opposite Osho Teerth path,
                        <br />
                        Koregaon Park, Pune 411001
                      </p>
                      <p className="mt-2 text-xs text-[#94A0A4]">
                        Quiet courtyard entry behind the bamboo wall
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B08968]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#94A0A4]">
                        Daily Hours & Parking
                      </p>
                      <dl className="mt-1.5 space-y-1 font-mono text-xs text-[#EDF0F1]">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#94A0A4]">Mon – Sun</dt>
                          <dd>06:00 — 22:00</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#94A0A4]">Deep clean</dt>
                          <dd>14:00 — 15:00</dd>
                        </div>
                      </dl>
                      <p className="mt-2 text-xs text-[#94A0A4]">
                        Basement car bays, shaded scooters & bicycle racks
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between border border-[#1E2628] bg-[#101517] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B08968]">
                    Front Desk (Demo Placeholder)
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#EDF0F1]">
                    Questions before stepping into the cold?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A0A4]">
                    Message the desk for current sauna pouring times, beginner
                    orientations, or Founding Dual availability. Contact info is a
                    showcase placeholder.
                  </p>
                </div>

                <div className="mt-7 space-y-3">
                  <a
                    href="tel:+919823000000"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#263033] bg-[#0A0D0E] px-5 text-sm font-medium text-[#EDF0F1] transition-colors hover:border-[#B08968] hover:text-[#B08968]"
                  >
                    <Phone className="h-4 w-4 text-[#B08968]" aria-hidden="true" />
                    <span className="font-mono">+91 98230 00000</span>
                    <span className="text-xs text-[#94A0A4]">(Demo)</span>
                  </a>
                  <a
                    href="https://wa.me/919823000000"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#B08968] px-5 text-sm font-semibold text-[#0A0D0E] transition-colors hover:bg-[#C49C7B]"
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

      {/* 11. Full 4-Column Dark Footer */}
      <footer className="bg-[#07090A] pb-24 pt-14 text-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#1E2628] pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 bg-[#B08968]" aria-hidden="true" />
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[#EDF0F1]">
                  Stillness Athletic
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#94A0A4]">
                Strength floor, 90°C cedar dry sauna, dual cold plunge pools, and
                quiet breathwork club in Koregaon Park, Pune.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#EDF0F1]">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#94A0A4]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#EDF0F1]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#EDF0F1]">
                Memberships
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#94A0A4]">
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF0F1]"
                  >
                    Recovery Drop-In — ₹900
                  </a>
                </li>
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF0F1]"
                  >
                    Recovery Only — ₹4,200/mo
                  </a>
                </li>
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF0F1]"
                  >
                    Full Club — ₹6,800/mo
                  </a>
                </li>
                <li>
                  <a
                    href="#memberships"
                    className="transition-colors hover:text-[#EDF0F1]"
                  >
                    Founding Dual — ₹11,500/mo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#EDF0F1]">
                Visit Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#94A0A4]">
                <li>Plot 14, Lane 7, Koregaon Park, Pune</li>
                <li className="font-mono">Daily · 06:00 — 22:00</li>
                <li className="font-mono">+91 98230 00000 (Demo)</li>
                <li className="font-mono">desk@stillness-demo.in</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 text-xs text-[#6F7E82] sm:flex-row sm:items-center sm:justify-between">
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
