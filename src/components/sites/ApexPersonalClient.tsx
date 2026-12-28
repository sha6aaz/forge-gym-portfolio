"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { BackToPortfolio } from "@/components/BackToPortfolio";

const PROGRAMS = [
  {
    index: "01",
    name: "12-Week Strength",
    cadence: "3 or 4 sessions / week",
    price: "₹18,500 / mo",
    summary:
      "Linear barbell progression for squat, bench, deadlift, and overhead press with video checks and written logbooks.",
    includes: ["Full strength assessment", "Custom training block", "Bi-weekly body composition check"],
  },
  {
    index: "02",
    name: "Body Recomposition",
    cadence: "3 sessions / week",
    price: "₹16,000 / mo",
    summary:
      "Fat loss without losing muscle. Built around compound lifting, daily step targets, and practical Indian meal structure.",
    includes: ["Protein & calorie baseline", "Private floor training", "Weekly progress check-in"],
  },
  {
    index: "03",
    name: "Mobility & Posture",
    cadence: "2 sessions / week",
    price: "₹14,500 / mo",
    summary:
      "Joint control, hip and shoulder range, and lower-back durability for desk workers and returning athletes.",
    includes: ["Joint range screening", "Pain-free loading plan", "15-min home routine"],
  },
];

const COACHES = [
  {
    name: "Arjun Malhotra",
    role: "Head Strength Coach",
    certs: "CSCS · 11 years coaching",
    bio: "Works with intermediate lifters and founders training before 9 AM. Focuses on barbell mechanics and steady progression.",
  },
  {
    name: "Neha Verma",
    role: "Body Composition Coach",
    certs: "PN1 · Former track athlete",
    bio: "Direct, no-nonsense coaching around strength volume, realistic food habits, and sustainable fat loss.",
  },
  {
    name: "Kabir Singh",
    role: "Mobility & Rehab Specialist",
    certs: "FMS Level 2 · 8 years coaching",
    bio: "Helps clients rebuild shoulders, knees, and hips after long desk hours or old sports injuries.",
  },
];

const GOALS = [
  "Build raw strength",
  "Lose fat & keep muscle",
  "Fix mobility & pain",
  "Return after a break",
];

const SLOTS = [
  "Mon–Fri · 06:30 AM",
  "Mon–Fri · 08:00 AM",
  "Mon–Fri · 12:30 PM",
  "Mon–Fri · 06:30 PM",
  "Sat · 09:00 AM",
];

export function ApexPersonalClient() {
  const [goal, setGoal] = useState(GOALS[0]);
  const [slot, setSlot] = useState(SLOTS[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);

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
    setBooked(true);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0F0E0D] text-[#F4F1EA]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#292622] bg-[#0F0E0D]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-4 w-px bg-[#C29B61]" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-[0.18em] uppercase text-[#F4F1EA]">
              Apex
            </span>
            <span className="hidden font-mono text-[11px] text-[#9B958C] sm:inline">
              Private Training
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-widest text-[#9B958C] md:flex">
            <a href="#programs" className="hover:text-[#F4F1EA]">
              Programs
            </a>
            <a href="#coaches" className="hover:text-[#F4F1EA]">
              Coaches
            </a>
            <a href="#assessment" className="hover:text-[#F4F1EA]">
              Assessment
            </a>
          </nav>

          <a
            href="#assessment"
            className="inline-flex min-h-[44px] items-center justify-center border border-[#C29B61] px-4 text-xs font-medium uppercase tracking-wider text-[#C29B61] transition-colors hover:bg-[#C29B61] hover:text-[#0F0E0D]"
          >
            Book Free Assessment
          </a>
        </div>
      </header>

      <main>
        {/* Calm editorial hero */}
        <section className="border-b border-[#292622]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#C29B61]">
                  Golf Course Road, Gurugram · Delhi NCR
                </p>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-5xl">
                  1-on-1 coaching in a quiet strength room.
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A8A298]">
                  No crowded cable stacks and no waiting for a rack. Three
                  private bays, one coach dedicated to your session, and written
                  programming tracked every week.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#assessment"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#C29B61] px-6 text-sm font-semibold text-[#0F0E0D] transition-colors hover:bg-[#CFA972]"
                  >
                    Book free assessment
                  </a>
                  <a
                    href="#programs"
                    className="inline-flex min-h-[48px] items-center justify-center border border-[#34302B] px-6 text-sm font-medium text-[#F4F1EA] hover:border-[#F4F1EA]"
                  >
                    View programs
                  </a>
                </div>

                <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#292622] pt-5 font-mono text-xs text-[#9B958C]">
                  <span>Max 3 clients on floor</span>
                  <span>By appointment only</span>
                  <span>Valet parking</span>
                </div>
              </div>

              <div className="border border-[#292622] bg-[#161412] lg:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/apex-personal.jpg"
                    alt="Apex Private Training studio bay with dumbbell rack and weight bench"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs */}
        <section id="programs" className="border-b border-[#292622] scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C29B61]">
              Training Blocks
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA]">
              Three focused programs.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PROGRAMS.map((prog) => (
                <article
                  key={prog.name}
                  className="flex flex-col justify-between border border-[#292622] bg-[#161412] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-[#9B958C]">
                      <span className="text-[#C29B61]">{prog.index}</span>
                      <span>{prog.cadence}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#F4F1EA]">
                      {prog.name}
                    </h3>
                    <p className="mt-2 font-mono text-lg text-[#C29B61]">
                      {prog.price}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#A8A298]">
                      {prog.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#292622] pt-4 text-xs text-[#C8C2B8]">
                      {prog.includes.map((line) => (
                        <li key={line} className="flex items-center gap-2.5">
                          <span className="h-1 w-1 bg-[#C29B61]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#assessment"
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center border border-[#34302B] text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors hover:border-[#C29B61] hover:text-[#C29B61]"
                  >
                    Start with assessment
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Coaches */}
        <section id="coaches" className="border-b border-[#292622] scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C29B61]">
              Coaching Team
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA]">
              Straight-talking coaches.
            </h2>

            <div className="mt-10 divide-y divide-[#292622] border-y border-[#292622]">
              {COACHES.map((coach) => (
                <div
                  key={coach.name}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <h3 className="text-lg font-semibold text-[#F4F1EA]">
                      {coach.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#C29B61]">{coach.role}</p>
                  </div>
                  <p className="font-mono text-xs text-[#9B958C] sm:col-span-3">
                    {coach.certs}
                  </p>
                  <p className="text-sm leading-relaxed text-[#A8A298] sm:col-span-5">
                    {coach.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Free Assessment Booking */}
        <section id="assessment" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 pb-24 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#C29B61]">
                  Step One
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F4F1EA]">
                  Book a free 45-minute assessment.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A8A298]">
                  We check basic movement patterns, review past injuries, and
                  map out a realistic 12-week plan before you spend anything.
                </p>
                <p className="mt-6 font-mono text-xs text-[#9B958C]">
                  Two Horizon Center, Golf Course Road, Sector 43, Gurugram
                </p>
              </div>

              <div className="lg:col-span-7">
                {booked ? (
                  <div className="border border-[#C29B61] bg-[#161412] p-6 sm:p-8">
                    <div className="flex h-8 w-8 items-center justify-center bg-[#C29B61] text-[#0F0E0D]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#F4F1EA]">
                      Assessment requested (demo)
                    </h3>
                    <p className="mt-2 text-sm text-[#A8A298]">
                      Thanks {name}. Goal: {goal}. Preferred slot: {slot}. We
                      will confirm via phone on {phone}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setPhone("");
                        setNote("");
                        setBooked(false);
                      }}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#34302B] px-5 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA]"
                    >
                      Submit another
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5 border border-[#292622] bg-[#161412] p-5 sm:p-8"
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
                            className={`min-h-[44px] border px-3.5 text-left text-sm transition-colors ${
                              goal === g
                                ? "border-[#C29B61] bg-[#C29B61]/15 text-[#F4F1EA]"
                                : "border-[#292622] bg-[#0F0E0D] text-[#9B958C] hover:border-[#49433B]"
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="apex-slot"
                        className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
                      >
                        Preferred slot
                      </label>
                      <select
                        id="apex-slot"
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

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="apex-name"
                          className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
                        >
                          Full name
                        </label>
                        <input
                          id="apex-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Pranav Kapoor"
                          className="min-h-[48px] w-full border border-[#292622] bg-[#0F0E0D] px-3.5 text-base text-[#F4F1EA] placeholder:text-[#5F5A52] focus:border-[#C29B61] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="apex-phone"
                          className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
                        >
                          Phone number
                        </label>
                        <input
                          id="apex-phone"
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
                        htmlFor="apex-note"
                        className="mb-2 block text-xs uppercase tracking-wider text-[#9B958C]"
                      >
                        Injuries or notes (optional)
                      </label>
                      <input
                        id="apex-note"
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Tight left shoulder, haven't squatted in 6 months"
                        className="min-h-[48px] w-full border border-[#292622] bg-[#0F0E0D] px-3.5 text-base text-[#F4F1EA] placeholder:text-[#5F5A52] focus:border-[#C29B61] focus:outline-none"
                      />
                    </div>

                    {error && <p className="text-xs text-[#C29B61]">{error}</p>}

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#C29B61] px-6 text-sm font-semibold text-[#0F0E0D] transition-colors hover:bg-[#CFA972] sm:w-auto"
                    >
                      Confirm free assessment
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <BackToPortfolio />
    </div>
  );
}
