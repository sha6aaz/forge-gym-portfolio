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

interface Program {
  id: string;
  index: string;
  name: string;
  tagline: string;
  priceMonthly: string;
  tierRange: string;
  frequency: string;
  nutritionCadence: string;
  duration: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
  goalPreset: string;
}

interface Coach {
  id: string;
  initials: string;
  name: string;
  role: string;
  experience: string;
  certs: string;
  specialty: string;
  bio: string;
  hours: string;
}

const NAV_LINKS = [
  { href: "#method", label: "Method" },
  { href: "#programs", label: "Programs" },
  { href: "#coaches", label: "Coaches" },
  { href: "#results", label: "Results" },
  { href: "#faq", label: "FAQ" },
  { href: "#studio", label: "Studio" },
];

const HERO_SPECS = [
  { value: "Strictly 1-on-1", label: "Dedicated coach every session" },
  { value: "Max 3 Clients / Hr", label: "Private bays, zero wait" },
  { value: "Weekly Check-Ins", label: "Logbook & habit review" },
  { value: "06:00 — 21:30", label: "Mon–Sat · Sun 07:30–15:00" },
];

const METHOD_STEPS = [
  {
    index: "01",
    title: "Assessment & Screen",
    timing: "Day 1 · 45 min · Free",
    description:
      "We record joint range across ankles, hips, thoracic spine, and shoulders, review training and injury history, and establish realistic baseline lifts.",
  },
  {
    index: "02",
    title: "Custom Written Plan",
    timing: "Day 2 · Delivered before session 1",
    description:
      "Your coach writes a 4-week mesocycle built around your schedule, recovery capacity, and available days — tracked on paper and shared digitally.",
  },
  {
    index: "03",
    title: "Every Rep Coached",
    timing: "Ongoing · 60 min sessions",
    description:
      "No distracted group floor or phone scrolling. Tempo, bracing, rest intervals, and load increments are adjusted in real time inside your reserved bay.",
  },
  {
    index: "04",
    title: "Monthly Re-Test",
    timing: "Every 4 weeks · Included",
    description:
      "Structured strength benchmarks, tape measurements, optional body composition scans, and movement video comparisons determine the next training block.",
  },
];

const STUDIO_FEATURES = [
  {
    index: "01",
    name: "Private Training Bays",
    spec: "3 enclosed bays · 280 sq ft each",
    description:
      "Each bay holds a half rack, calibrated Olympic barbell, urethane plates, adjustable leather bench, dual-stack cable column, and knurled dumbbells from 2 kg to 40 kg.",
    details: [
      "Natural daylight with matte acoustic plaster walls",
      "Shock-absorbing herringbone rubber & oak flooring",
      "Chalk bowl, fractional plates & tripod filming mount",
    ],
  },
  {
    index: "02",
    name: "Movement & Mobility Corner",
    spec: "Dedicated turf & floorwork zone",
    description:
      "A calm stretch and prep area equipped for warm-ups, loaded mobility drills, breath resets, and post-injury return-to-lifting protocols.",
    details: [
      "Wall stall bars, slant boards & gymnastics rings",
      "Steel maces, clubbells & heavy resistance bands",
      "Firm high-density mats and foam recovery rollers",
    ],
  },
  {
    index: "03",
    name: "Body Composition Tracking",
    spec: "Private consultation room",
    description:
      "Objective progress tracking without mirrors or public weigh-ins. Measurements stay strictly between you and your assigned coach.",
    details: [
      "Monthly multi-frequency bioimpedance scan",
      "Consistent seven-point circumference tape log",
      "Standardised progress photos upon client request",
    ],
  },
  {
    index: "04",
    name: "Quiet Locker & Espresso Bar",
    spec: "Single-occupancy suites",
    description:
      "Built for professionals stepping in before work or between meetings. Arrive with just shoes and leave ready for the office.",
    details: [
      "Two private rain-shower rooms with fresh towels",
      "Keyed lockers, garment steamer & grooming kit",
      "Filtered still water, electrolytes & single-origin espresso",
    ],
  },
];

const PROGRAMS: Program[] = [
  {
    id: "strength",
    index: "01",
    name: "12-Week Strength",
    tagline: "Structured barbell & dumbbell progression for measurable output.",
    priceMonthly: "₹28,000 / mo",
    tierRange: "4 sessions/wk · ₹24,000/mo at 3 sessions/wk",
    frequency: "3 or 4 private sessions / week (60 min)",
    nutritionCadence: "Bi-weekly calorie & protein alignment check",
    duration: "12-week written block (3 x 4-week waves)",
    bestFor:
      "Intermediate lifters, executives training before 9 AM, and beginners ready to build a reliable foundation on squat, hinge, press, and pull patterns.",
    summary:
      "No random workouts. Every session feeds directly into a progressive logbook targeting steady load increases, clean joint mechanics, and lasting work capacity.",
    deliverables: [
      "45-minute baseline movement & strength screen",
      "Custom 12-week written training block with tempo cues",
      "Form video feedback on key lifts between sessions",
      "Monthly benchmark re-test & progress report",
      "Access to studio travel templates when flying",
    ],
    goalPreset: "Build raw strength",
  },
  {
    id: "recomp",
    index: "02",
    name: "Body Recomposition",
    tagline: "Lose body fat steadily while preserving — or adding — lean muscle.",
    priceMonthly: "₹22,500 / mo",
    tierRange: "3 sessions/wk · ₹26,500/mo with weekly 1-on-1 diet call",
    frequency: "3 private sessions / week (60 min)",
    nutritionCadence: "Weekly WhatsApp meal & step review (every Sunday)",
    duration: "16-week recommended commitment",
    bestFor:
      "Busy professionals with fluctuating dining schedules who want visible waist reduction and better energy without crash dieting or endless cardio.",
    summary:
      "Combines high-efficiency compound lifting, realistic daily step targets, and practical Indian meal frameworks built around home cooking and eating out.",
    deliverables: [
      "Maintenance calorie, protein & fibre baseline",
      "Practical Indian vegetarian or non-veg meal structure",
      "Weekly body weight trend, waist & adherence review",
      "Dedicated private bay coaching with progressive volume",
      "Travel & restaurant survival playbook",
    ],
    goalPreset: "Lose fat & keep muscle",
  },
  {
    id: "mobility",
    index: "03",
    name: "Mobility & Posture",
    tagline: "Rebuild joint range, back resilience, and pain-free strength.",
    priceMonthly: "₹18,000 / mo",
    tierRange: "2 sessions/wk · ₹22,000/mo at 3 sessions/wk",
    frequency: "2 private sessions / week (60 min)",
    nutritionCadence: "Optional monthly recovery & hydration check",
    duration: "8- to 12-week corrective & loading cycle",
    bestFor:
      "Desk-bound founders, parents returning after years off, runners dealing with stiff hips, or lifters navigating nagging shoulder and lower-back tightness.",
    summary:
      "Rather than passive stretching alone, we build active strength at end range so your neck, shoulders, hips, and knees hold up under real daily life.",
    deliverables: [
      "Detailed joint-by-joint mobility & gait screen",
      "Pain-free strength loading plan tailored to history",
      "15-minute morning home routine with video cues",
      "Desk setup & walking cadence recommendations",
      "Re-assessment at week 4 and week 8",
    ],
    goalPreset: "Fix mobility & pain",
  },
];

const COACHES: Coach[] = [
  {
    id: "arjun",
    initials: "AM",
    name: "Arjun Malhotra",
    role: "Head Strength Coach",
    experience: "11 years experience",
    certs: "CSCS · Ex-National Powerlifting Medallist",
    specialty: "Barbell strength & athletic conditioning",
    bio: "Coaches early-morning founders and intermediate lifters focused on squat, hinge, and pressing numbers without joint flare-ups. Known for calm, precise cueing and detailed logbooks.",
    hours: "Mon–Sat · 06:00 — 14:00",
  },
  {
    id: "neha",
    initials: "NV",
    name: "Neha Verma",
    role: "Senior Body Composition Coach",
    experience: "9 years experience",
    certs: "PN1 · ACSM-CPT · Former Track Athlete",
    specialty: "Body recomposition & practical nutrition",
    bio: "Direct, structured coaching built around sustainable strength volume and realistic home-cooked meal planning. Helps clients stay consistent through travel weeks and family dinners.",
    hours: "Mon–Sat · 07:00 — 19:00",
  },
  {
    id: "kabir",
    initials: "KS",
    name: "Kabir Singh",
    role: "Mobility & Return-to-Lift Specialist",
    experience: "8 years experience",
    certs: "FMS Level 2 · FRCms · Rehab Conditioning",
    specialty: "Joint durability, posture & post-injury strength",
    bio: "Works with clients rebuilding shoulders, knees, and lower backs after desk work or old sports injuries. Bridges physiotherapy gaps directly into confident free-weight training.",
    hours: "Mon–Sat · 10:00 — 21:00",
  },
];

const CLIENT_RESULTS = [
  {
    initials: "PK",
    name: "Pranav K., 39",
    profile: "Architect · Defence Colony",
    program: "12-Week Strength (continued 24 wks)",
    timeline: "24 weeks",
    headline: "Zero lower-back flare-ups. +42 kg on deadlift.",
    metrics: [
      { label: "Deadlift", value: "80 kg to 122 kg" },
      { label: "Sessions kept", value: "68 / 72 booked" },
      { label: "Waist", value: "-6.5 cm" },
    ],
    quote:
      "I had stopped lifting twice because my lower back locked up every few months. Having one coach watch every warm-up set and hold me back on tired days changed everything.",
  },
  {
    initials: "SR",
    name: "Shruti R., 34",
    profile: "Product Director · Jor Bagh",
    program: "Body Recomposition",
    timeline: "18 weeks",
    headline: "Down 7.4 kg while hitting her first unassisted pull-up.",
    metrics: [
      { label: "Body weight", value: "71.2 to 63.8 kg" },
      { label: "Pull-ups", value: "0 to 3 strict reps" },
      { label: "Daily steps", value: "4.2k to 9.0k avg" },
    ],
    quote:
      "No forbidden foods and no guilt when I travelled to Mumbai twice a month. Neha gave me three simple dinner swaps and consistent 7:30 AM sessions I never dreaded.",
  },
  {
    initials: "RG",
    name: "Rajeev G., 51",
    profile: "Corporate Counsel · Golf Links",
    program: "Mobility & Posture",
    timeline: "16 weeks",
    headline: "Returned to pain-free overhead pressing and 36 holes of golf.",
    metrics: [
      { label: "Shoulder flexion", value: "Full symmetrical range" },
      { label: "Training cadence", value: "2x/wk + 15m home" },
      { label: "Sleep quality", value: "Markedly improved" },
    ],
    quote:
      "I avoided regular gyms because I felt rushed and slightly intimidated. Here it is quiet, punctual, and built around how my body actually moves at fifty-one.",
  },
];

const FAQS = [
  {
    q: "Is Apex beginner-friendly if I have never lifted barbells before?",
    a: "Yes. More than half of our clients start with little or no barbell experience. Your first four weeks focus entirely on controlled movement patterns, light progressive dumbbells, and comfortable breathing mechanics inside a private bay — nobody else is watching.",
  },
  {
    q: "How does session rescheduling work if my work calendar shifts?",
    a: "You can reschedule any session up to 6 hours before your start time with zero charge, directly via WhatsApp with your coach. Missed slots inside 6 hours count toward the month so we can keep peak morning bays fair for everyone.",
  },
  {
    q: "Is nutrition support included, or is it a strict meal plan?",
    a: "Practical nutrition guidance is included in both Body Recomposition (weekly review) and 12-Week Strength (bi-weekly review). We never prescribe rigid crash diets — instead we calibrate protein targets, meal timing, and realistic swaps around your home kitchen and social calendar.",
  },
  {
    q: "Do you offer couple or partner 2-on-1 training?",
    a: "Yes, limited to four partner slots per day. Two partners with similar schedules can share one dedicated bay and coach at ₹34,000/mo combined for 3 sessions per week. Each partner still gets an individual logbook and adjusted weights.",
  },
  {
    q: "How is parking handled at Defence Colony?",
    a: "Complimentary valet parking is available directly outside our Defence Colony Market entrance during all morning and evening slots. Reserved shaded basement bays are available for early 06:00 and 07:00 AM clients.",
  },
  {
    q: "What payment options and billing cycles are available?",
    a: "We accept UPI, credit/debit cards, bank transfer, and GST-compliant company invoices. Memberships run month-to-month after your initial assessment with zero annual lock-in. Pausing for up to 3 weeks for travel or medical reasons is included.",
  },
];

const GOALS = [
  "Build raw strength",
  "Lose fat & keep muscle",
  "Fix mobility & pain",
  "Return after a break",
];

const COACH_OPTIONS = ["No preference (match me)", ...COACHES.map((c) => c.name)];

const SLOTS = [
  "Mon–Fri · 06:30 AM",
  "Mon–Fri · 08:00 AM",
  "Mon–Fri · 12:30 PM",
  "Mon–Fri · 06:30 PM",
  "Sat · 09:00 AM",
];

interface BookingFormProps {
  idPrefix: string;
  goal: string;
  setGoal: (g: string) => void;
  coach: string;
  setCoach: (c: string) => void;
  slot: string;
  setSlot: (s: string) => void;
  name: string;
  setName: (n: string) => void;
  phone: string;
  setPhone: (p: string) => void;
  note: string;
  setNote: (n: string) => void;
  error: string;
  booked: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

function AssessmentFormFields({
  idPrefix,
  goal,
  setGoal,
  coach,
  setCoach,
  slot,
  setSlot,
  name,
  setName,
  phone,
  setPhone,
  note,
  setNote,
  error,
  booked,
  onSubmit,
  onReset,
}: BookingFormProps) {
  if (booked) {
    return (
      <div className="border border-[#C29B61] bg-[#161412] p-6 sm:p-8">
        <div className="flex h-9 w-9 items-center justify-center bg-[#C29B61] text-[#0F0E0D]">
          <Check className="h-4 w-4" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold text-[#F4F1EA]">
          Assessment requested (demo confirmation)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A8A298]">
          Thank you, {name}. This is a showcase booking preview — no real
          appointment has been charged or dispatched.
        </p>
        <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#292622] pt-5 text-xs sm:grid-cols-2">
          <div>
            <dt className="uppercase tracking-wider text-[#9B958C]">Goal</dt>
            <dd className="mt-1 font-medium text-[#F4F1EA]">{goal}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-[#9B958C]">
              Preferred coach
            </dt>
            <dd className="mt-1 font-medium text-[#F4F1EA]">{coach}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-[#9B958C]">Slot</dt>
            <dd className="mt-1 font-mono text-[#F4F1EA]">{slot}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-[#9B958C]">Phone</dt>
            <dd className="mt-1 font-mono text-[#F4F1EA]">{phone}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#34302B] px-5 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors hover:border-[#C29B61] hover:text-[#C29B61]"
        >
          Modify or submit another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 border border-[#292622] bg-[#161412] p-5 sm:p-8"
      noValidate
    >
      <div>
        <span className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]">
          Primary goal
        </span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {GOALS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGoal(g)}
              aria-pressed={goal === g}
              className={`min-h-[44px] border px-3.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29B61] ${
                goal === g
                  ? "border-[#C29B61] bg-[#C29B61]/15 font-medium text-[#F4F1EA]"
                  : "border-[#292622] bg-[#0F0E0D] text-[#A8A298] hover:border-[#49433B]"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-coach`}
            className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
          >
            Preferred coach
          </label>
          <select
            id={`${idPrefix}-coach`}
            value={coach}
            onChange={(e) => setCoach(e.target.value)}
            className="min-h-[48px] w-full border border-[#292622] bg-[#0F0E0D] px-3.5 text-base text-[#F4F1EA] focus:border-[#C29B61] focus:outline-none"
          >
            {COACH_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-slot`}
            className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
          >
            Preferred time slot
          </label>
          <select
            id={`${idPrefix}-slot`}
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="min-h-[48px] w-full border border-[#292622] bg-[#0F0E0D] px-3.5 text-base text-[#F4F1EA] focus:border-[#C29B61] focus:outline-none"
          >
            {SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
          >
            Full name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Siddharth Menon"
            className="min-h-[48px] w-full border border-[#292622] bg-[#0F0E0D] px-3.5 text-base text-[#F4F1EA] placeholder:text-[#5F5A52] focus:border-[#C29B61] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
          >
            Phone number
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98110 72340"
            className="min-h-[48px] w-full border border-[#292622] bg-[#0F0E0D] px-3.5 text-base text-[#F4F1EA] placeholder:text-[#5F5A52] focus:border-[#C29B61] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-note`}
          className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
        >
          Injuries or training history (optional)
        </label>
        <input
          id={`${idPrefix}-note`}
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tight left shoulder, returning after 8 months off"
          className="min-h-[48px] w-full border border-[#292622] bg-[#0F0E0D] px-3.5 text-base text-[#F4F1EA] placeholder:text-[#5F5A52] focus:border-[#C29B61] focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-sm text-[#C29B61]" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#C29B61] px-6 text-sm font-semibold text-[#0F0E0D] transition-colors hover:bg-[#CFA972] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29B61] sm:w-auto"
        >
          Request free assessment
        </button>
        <p className="font-mono text-[11px] text-[#9B958C]">
          No payment required · Demo preview form
        </p>
      </div>
    </form>
  );
}

export function ApexPersonalClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState(PROGRAMS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Shared booking state across drawer & inline section
  const [goal, setGoal] = useState(GOALS[0]);
  const [coach, setCoach] = useState(COACH_OPTIONS[0]);
  const [slot, setSlot] = useState(SLOTS[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);

  const activeProgram =
    PROGRAMS.find((p) => p.id === selectedProgramId) ?? PROGRAMS[0];

  useEffect(() => {
    if (!drawerOpen && !mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, mobileMenuOpen]);

  function openAssessmentDrawer(preset?: { coachName?: string; goalName?: string }) {
    if (preset?.coachName) setCoach(preset.coachName);
    if (preset?.goalName) setGoal(preset.goalName);
    setBooked(false);
    setError("");
    setMobileMenuOpen(false);
    setDrawerOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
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
    setBooked(true);
  }

  function handleReset() {
    setName("");
    setPhone("");
    setNote("");
    setError("");
    setBooked(false);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0F0E0D] text-[#F4F1EA]">
      {/* 1. Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#292622] bg-[#0F0E0D]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29B61]"
          >
            <span className="h-4 w-px bg-[#C29B61]" aria-hidden="true" />
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F4F1EA]">
              Apex
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-wider text-[#9B958C] sm:inline">
              Private Training
            </span>
          </a>

          <nav
            className="hidden items-center gap-6 text-xs uppercase tracking-widest text-[#9B958C] lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F4F1EA]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openAssessmentDrawer()}
              className="hidden min-h-[44px] items-center justify-center border border-[#C29B61] px-4 text-xs font-medium uppercase tracking-wider text-[#C29B61] transition-colors hover:bg-[#C29B61] hover:text-[#0F0E0D] sm:inline-flex"
            >
              Book Assessment
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="apex-mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#292622] text-[#F4F1EA] transition-colors hover:border-[#C29B61] lg:hidden"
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
            id="apex-mobile-menu"
            className="border-t border-[#292622] bg-[#0F0E0D] lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-6xl flex-col divide-y divide-[#292622] px-4 py-2 sm:px-6"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-sm uppercase tracking-widest text-[#C8C2B8] hover:text-[#F4F1EA]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#C29B61]" aria-hidden="true" />
                </a>
              ))}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => openAssessmentDrawer()}
                  className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#C29B61] px-5 text-sm font-semibold text-[#0F0E0D]"
                >
                  Book Free Assessment
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* 2. Full-Bleed Edge-to-Edge Hero */}
        <section className="relative flex min-h-[82dvh] flex-col justify-between overflow-hidden border-b border-[#292622]">
          <img
            src="/images/apex-personal.jpg"
            alt="Apex Private Training studio bay with matte black dumbbells, inclined leather bench, cable stack, and natural window light"
            className="absolute inset-0 h-full w-full object-cover object-[58%_50%]"
          />
          {/* Atmospheric directional scrims keeping studio dumbbells, leather bench & warm ceiling light clear */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0F0E0D]/92 via-[#0F0E0D]/62 to-[#0F0E0D]/15"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0F0E0D] via-[#0F0E0D]/25 to-[#0F0E0D]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C29B61]">
                Defence Colony · Delhi NCR
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-tight text-[#F4F1EA] sm:text-5xl lg:text-6xl">
                Quiet strength coaching, strictly 1-on-1.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#D8D3C9] sm:text-lg">
                Three private bays, no waiting for a rack, and one senior coach
                writing and tracking every session around your body and schedule.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => openAssessmentDrawer()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C29B61] px-6 text-sm font-semibold text-[#0F0E0D] transition-colors hover:bg-[#CFA972] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29B61]"
                >
                  <span>Book Free Assessment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#programs"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#F4F1EA]/40 bg-[#0F0E0D]/45 px-6 text-sm font-medium text-[#F4F1EA] backdrop-blur-xs transition-colors hover:border-[#F4F1EA] hover:bg-[#0F0E0D]/75"
                >
                  See Programs
                </a>
              </div>
            </div>
          </div>

          {/* Pinned bottom spec strip */}
          <div className="relative z-10 border-t border-[#F4F1EA]/15 bg-[#0F0E0D]/85 backdrop-blur-sm">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[#292622] lg:grid-cols-4 lg:divide-y-0">
              {HERO_SPECS.map((spec) => (
                <div key={spec.value} className="px-4 py-4 sm:px-6">
                  <p className="font-mono text-sm font-medium text-[#C29B61] sm:text-[15px]">
                    {spec.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A8A298]">{spec.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. The Coaching Method (How It Works) */}
        <section id="method" className="scroll-mt-16 border-b border-[#292622]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                  The Coaching Method
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl">
                  Four steps from baseline screen to lasting strength.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#A8A298]">
                Every client starts the exact same way — no guesswork workouts,
                no rushed trial pitch, and no rotating floor trainers.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-px border border-[#292622] bg-[#292622] sm:grid-cols-2 lg:grid-cols-4">
              {METHOD_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="flex flex-col justify-between bg-[#141210] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#C29B61]">{step.index}</span>
                      <span className="text-[#9B958C]">{step.timing.split(" · ")[0]}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-[#F4F1EA]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A8A298]">
                      {step.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-[#292622] pt-3 font-mono text-[11px] text-[#C8C2B8]">
                    {step.timing}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Inside the Private Studio */}
        <section className="border-b border-[#292622] bg-[#13110F]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                  Inside the Private Studio
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl">
                  Built for focus, privacy, and zero queues.
                </h2>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#9B958C]">
                3,200 sq ft · First Floor · Defence Colony
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {STUDIO_FEATURES.map((feature) => (
                <article
                  key={feature.index}
                  className="border border-[#292622] bg-[#0F0E0D] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[#C29B61]">{feature.index}</span>
                    <span className="text-[#9B958C]">{feature.spec}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#F4F1EA]">
                    {feature.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8A298]">
                    {feature.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#292622] pt-4 text-xs text-[#C8C2B8]">
                    {feature.details.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 bg-[#C29B61]"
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
        </section>

        {/* 5. Flagship Training Programs (Interactive Selector) */}
        <section id="programs" className="scroll-mt-16 border-b border-[#292622]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                  Training Programs
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl">
                  Three flagship coaching blocks.
                </h2>
              </div>
              <p className="font-mono text-xs text-[#9B958C]">
                Transparent monthly tiers · ₹18,000 — ₹28,000 / mo
              </p>
            </div>

            {/* Interactive Selector Tabs */}
            <div
              className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3"
              role="tablist"
              aria-label="Training programs"
            >
              {PROGRAMS.map((prog) => {
                const isSelected = prog.id === activeProgram.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    role="tab"
                    id={`tab-${prog.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${prog.id}`}
                    onClick={() => setSelectedProgramId(prog.id)}
                    className={`min-h-[120px] border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29B61] ${
                      isSelected
                        ? "border-[#C29B61] bg-[#191613]"
                        : "border-[#292622] bg-[#13110F] hover:border-[#49433B]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span
                        className={isSelected ? "text-[#C29B61]" : "text-[#9B958C]"}
                      >
                        {prog.index}
                      </span>
                      <span className="text-[#C29B61]">{prog.priceMonthly}</span>
                    </div>
                    <p className="mt-3 text-lg font-semibold text-[#F4F1EA]">
                      {prog.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A8A298]">
                      {prog.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Program Breakdown Panel */}
            <div
              role="tabpanel"
              id={`panel-${activeProgram.id}`}
              aria-labelledby={`tab-${activeProgram.id}`}
              className="mt-6 grid grid-cols-1 gap-8 border border-[#292622] bg-[#161412] p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-2xl font-semibold text-[#F4F1EA]">
                    {activeProgram.name}
                  </h3>
                  <span className="font-mono text-xl font-medium text-[#C29B61]">
                    {activeProgram.priceMonthly}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[#9B958C]">
                  {activeProgram.tierRange}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-[#C8C2B8]">
                  {activeProgram.summary}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#292622] pt-5 sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9B958C]">
                      Session frequency
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-[#F4F1EA]">
                      {activeProgram.frequency}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9B958C]">
                      Nutrition check-in
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-[#F4F1EA]">
                      {activeProgram.nutritionCadence}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9B958C]">
                      Typical block
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-[#F4F1EA]">
                      {activeProgram.duration}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-[#292622] pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9B958C]">
                    Who it fits
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8A298]">
                    {activeProgram.bestFor}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[#292622] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#C29B61]">
                    Included every month
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-[#D8D3C9]">
                    {activeProgram.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openAssessmentDrawer({ goalName: activeProgram.goalPreset })
                    }
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C29B61] px-5 text-sm font-semibold text-[#0F0E0D] transition-colors hover:bg-[#CFA972]"
                  >
                    <span>Book assessment for {activeProgram.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="text-center font-mono text-[11px] text-[#9B958C]">
                    GST extra as applicable · No annual lock-in
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Coaches */}
        <section
          id="coaches"
          className="scroll-mt-16 border-b border-[#292622] bg-[#13110F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                  Senior Coaching Team
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl">
                  Experienced coaches, capped client rosters.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#A8A298]">
                Every coach carries a maximum of 14 active clients so session
                notes, form videos, and check-ins stay sharp.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {COACHES.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col justify-between border border-[#292622] bg-[#0F0E0D] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-12 w-12 items-center justify-center border border-[#C29B61]/50 bg-[#191613] font-mono text-sm font-medium text-[#C29B61]"
                        aria-hidden="true"
                      >
                        {member.initials}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#9B958C]">
                        {member.experience}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold text-[#F4F1EA]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#C29B61]">{member.role}</p>
                    <p className="mt-3 font-mono text-[11px] text-[#9B958C]">
                      {member.certs}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#A8A298]">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#292622] pt-4">
                    <p className="font-mono text-[11px] text-[#C8C2B8]">
                      Specialty: {member.specialty}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#9B958C]">
                      {member.hours}
                    </p>
                    <button
                      type="button"
                      onClick={() => openAssessmentDrawer({ coachName: member.name })}
                      className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center border border-[#34302B] px-4 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors hover:border-[#C29B61] hover:text-[#C29B61]"
                    >
                      Book with {member.name.split(" ")[0]}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Client Results & Stories */}
        <section id="results" className="scroll-mt-16 border-b border-[#292622]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                  Client Results
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl">
                  Steady progress over real-world timelines.
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9B958C]">
                Sample showcase client stories
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {CLIENT_RESULTS.map((story) => (
                <article
                  key={story.name}
                  className="flex flex-col justify-between border border-[#292622] bg-[#141210] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-[#9B958C]">
                      <span>{story.program.split(" (")[0]}</span>
                      <span className="text-[#C29B61]">{story.timeline}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold leading-snug text-[#F4F1EA]">
                      {story.headline}
                    </h3>

                    <dl className="mt-5 divide-y divide-[#292622] border-y border-[#292622]">
                      {story.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between py-2.5 text-xs"
                        >
                          <dt className="text-[#9B958C]">{metric.label}</dt>
                          <dd className="font-mono font-medium text-[#F4F1EA]">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <blockquote className="mt-5 text-sm leading-relaxed text-[#A8A298]">
                      &ldquo;{story.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#292622] pt-4">
                    <span
                      className="flex h-9 w-9 items-center justify-center border border-[#34302B] bg-[#0F0E0D] font-mono text-xs text-[#C29B61]"
                      aria-hidden="true"
                    >
                      {story.initials}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#F4F1EA]">
                        {story.name}
                      </p>
                      <p className="text-xs text-[#9B958C]">{story.profile}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Interactive Free Assessment Booking Section */}
        <section
          id="assessment"
          className="scroll-mt-16 border-b border-[#292622] bg-[#13110F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                  Free 45-Minute Assessment
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl">
                  See the room and meet your coach first.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A8A298]">
                  We run a calm movement screen, discuss past injuries or time
                  constraints, and walk you through a realistic 12-week plan
                  before you decide whether to join.
                </p>

                <ul className="mt-8 space-y-3 border-t border-[#292622] pt-6 text-sm text-[#C8C2B8]">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]"
                      aria-hidden="true"
                    />
                    <span>Zero high-pressure sales pitch or front-desk call center</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]"
                      aria-hidden="true"
                    />
                    <span>Walk out with written takeaways from your screen</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]"
                      aria-hidden="true"
                    />
                    <span>Complimentary valet parking at Defence Colony entrance</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <AssessmentFormFields
                  idPrefix="inline-apex"
                  goal={goal}
                  setGoal={setGoal}
                  coach={coach}
                  setCoach={setCoach}
                  slot={slot}
                  setSlot={setSlot}
                  name={name}
                  setName={setName}
                  phone={phone}
                  setPhone={setPhone}
                  note={note}
                  setNote={setNote}
                  error={error}
                  booked={booked}
                  onSubmit={handleSubmit}
                  onReset={handleReset}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ Accordion */}
        <section id="faq" className="scroll-mt-16 border-b border-[#292622]">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
              Questions & Policies
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl">
              Frequently asked before starting.
            </h2>

            <div className="mt-10 divide-y divide-[#292622] border-y border-[#292622]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`apex-faq-${idx}`}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#F4F1EA] transition-colors hover:text-[#C29B61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29B61]"
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <Minus
                          className="h-4 w-4 shrink-0 text-[#C29B61]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="h-4 w-4 shrink-0 text-[#9B958C]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        id={`apex-faq-${idx}`}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#A8A298]"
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

        {/* 10. Location, Hours, Parking & WhatsApp / Call CTA */}
        <section
          id="studio"
          className="scroll-mt-16 border-b border-[#292622] bg-[#13110F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="border border-[#292622] bg-[#0F0E0D] p-6 sm:p-8 lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                  Visit the Studio
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F4F1EA] sm:text-3xl">
                  Defence Colony, New Delhi.
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#292622] pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#9B958C]">
                        Address
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F4F1EA]">
                        D-24, First Floor, Defence Colony Market Road,
                        <br />
                        New Delhi 110024
                      </p>
                      <p className="mt-2 text-xs text-[#9B958C]">
                        Private lift access · 4 min from Moolchand Metro
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#9B958C]">
                        Hours & Parking
                      </p>
                      <dl className="mt-1.5 space-y-1 font-mono text-xs text-[#F4F1EA]">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#9B958C]">Mon – Sat</dt>
                          <dd>06:00 — 21:30</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#9B958C]">Sunday</dt>
                          <dd>07:30 — 15:00</dd>
                        </div>
                      </dl>
                      <p className="mt-2 text-xs text-[#9B958C]">
                        Complimentary valet parking outside Block D gate
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between border border-[#292622] bg-[#161412] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C29B61]">
                    Direct Line (Demo Placeholder)
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#F4F1EA]">
                    Prefer to speak with a coach directly?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8A298]">
                    Ask about current early-morning bay availability, partner
                    slots, or returning from an injury. Contact details below are
                    showcase placeholders.
                  </p>
                </div>

                <div className="mt-7 space-y-3">
                  <a
                    href="tel:+919811000000"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#34302B] bg-[#0F0E0D] px-5 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#C29B61] hover:text-[#C29B61]"
                  >
                    <Phone className="h-4 w-4 text-[#C29B61]" aria-hidden="true" />
                    <span className="font-mono">+91 98110 00000</span>
                    <span className="text-xs text-[#9B958C]">(Demo)</span>
                  </a>
                  <a
                    href="https://wa.me/919811000000"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C29B61] px-5 text-sm font-semibold text-[#0F0E0D] transition-colors hover:bg-[#CFA972]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Studio (Demo)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Full 4-Column Dark Footer */}
      <footer className="bg-[#0B0A09] pb-24 pt-14 text-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#292622] pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-4 w-px bg-[#C29B61]" aria-hidden="true" />
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F4F1EA]">
                  Apex
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#9B958C]">
                Private 1-on-1 strength and coaching studio in Defence Colony,
                Delhi NCR. Capped at three clients on the floor per hour.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#F4F1EA]">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9B958C]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F4F1EA]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#F4F1EA]">
                Programs
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9B958C]">
                <li>
                  <a
                    href="#programs"
                    onClick={() => setSelectedProgramId("strength")}
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    12-Week Strength — ₹28,000/mo
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    onClick={() => setSelectedProgramId("recomp")}
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    Body Recomposition — ₹22,500/mo
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    onClick={() => setSelectedProgramId("mobility")}
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    Mobility & Posture — ₹18,000/mo
                  </a>
                </li>
                <li className="pt-1 font-mono text-[11px] text-[#7D776F]">
                  Partner 2-on-1 available on request
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#F4F1EA]">
                Studio Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#9B958C]">
                <li>D-24, Defence Colony Market Rd, New Delhi</li>
                <li className="font-mono">Mon–Sat · 06:00 — 21:30</li>
                <li className="font-mono">+91 98110 00000 (Demo)</li>
                <li className="font-mono">hello@apexprivate-demo.in</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 text-xs text-[#7D776F] sm:flex-row sm:items-center sm:justify-between">
            <p>Apex Private Training — Portfolio Showcase Concept</p>
            <p className="font-mono text-[11px]">
              Forms, phone numbers & client stories are illustrative demo data.
            </p>
          </div>
        </div>
      </footer>

      {/* Assessment Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apex-drawer-title"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#292622] bg-[#0F0E0D]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#292622] bg-[#0F0E0D]/95 px-5 py-4 backdrop-blur-sm sm:px-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#C29B61]">
                  Free 45-Min Assessment
                </p>
                <h2
                  id="apex-drawer-title"
                  className="text-lg font-semibold text-[#F4F1EA]"
                >
                  Reserve your studio visit
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close assessment drawer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#292622] text-[#F4F1EA] transition-colors hover:border-[#C29B61]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 p-5 sm:p-7">
              <AssessmentFormFields
                idPrefix="drawer-apex"
                goal={goal}
                setGoal={setGoal}
                coach={coach}
                setCoach={setCoach}
                slot={slot}
                setSlot={setSlot}
                name={name}
                setName={setName}
                phone={phone}
                setPhone={setPhone}
                note={note}
                setNote={setNote}
                error={error}
                booked={booked}
                onSubmit={handleSubmit}
                onReset={handleReset}
              />
            </div>
          </div>
        </div>
      )}

      <BackToPortfolio />
    </div>
  );
}
