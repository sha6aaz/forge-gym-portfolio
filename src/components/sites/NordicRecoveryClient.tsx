"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { BackToPortfolio } from "@/components/BackToPortfolio";

const PROTOCOL = [
  {
    index: "01",
    temp: "90°C",
    duration: "15 – 20 min",
    title: "Finnish Dry Sauna",
    description:
      "Cedar timber sauna room kept dry at 90°C. Sit low on the first round and move up as heat tolerance improves.",
  },
  {
    index: "02",
    temp: "4°C",
    duration: "2 – 4 min",
    title: "Cold Plunge Pools",
    description:
      "Filtered ozone tubs held steadily at 4°C. Focus on slow exhales through the mouth for the first 30 seconds.",
  },
  {
    index: "03",
    temp: "Ambient",
    duration: "40 min",
    title: "Guided Breathwork",
    description:
      "Small-group nasal breathing and down-regulation sessions every morning and evening to lower heart rate after training.",
  },
  {
    index: "04",
    temp: "21°C",
    duration: "All day",
    title: "Open Strength Floor",
    description:
      "Four half racks, kettlebells up to 40 kg, Assault bikes, and Concept2 ergs in a calm, well-lit training bay.",
  },
];

const PLANS = [
  {
    name: "Recovery Only",
    monthly: 6800,
    annualPerMonth: 5600,
    note: "Unlimited sauna, cold plunge, and breathwork sessions.",
  },
  {
    name: "Club All-Access",
    monthly: 9500,
    annualPerMonth: 7900,
    note: "Strength floor plus full contrast suite, towel service, and locker.",
    featured: true,
  },
  {
    name: "10-Session Pass",
    monthly: 8500,
    annualPerMonth: 8500,
    note: "Flexible entry pack valid for 90 days. No auto-renewal.",
    flat: true,
  },
];

const SESSION_TYPES = [
  "Sauna + Cold Plunge (60 min)",
  "Guided Breathwork + Plunge (75 min)",
  "Gym + Recovery Circuit (90 min)",
];

const RECOVERY_DAYS = ["Tomorrow", "Wed", "Thu", "Fri", "Sat"];
const RECOVERY_SLOTS = ["07:00 AM", "09:00 AM", "12:30 PM", "05:30 PM", "07:30 PM"];

export function NordicRecoveryClient() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [sessionType, setSessionType] = useState(SESSION_TYPES[0]);
  const [day, setDay] = useState(RECOVERY_DAYS[0]);
  const [slot, setSlot] = useState(RECOVERY_SLOTS[3]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  function formatINR(value: number) {
    return `₹${value.toLocaleString("en-IN")}`;
  }

  function handleBooking(event: React.FormEvent<HTMLFormElement>) {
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
    <div className="min-h-screen overflow-x-hidden bg-[#0A0D0E] text-[#EDF0F1]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#1E2628] bg-[#0A0D0E]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 bg-[#B08968]" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-[0.12em] uppercase text-[#EDF0F1]">
              Stillness Athletic
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-xs uppercase tracking-widest text-[#94A0A4] md:flex">
            <a href="#protocol" className="hover:text-[#EDF0F1]">
              Contrast Guide
            </a>
            <a href="#membership" className="hover:text-[#EDF0F1]">
              Membership
            </a>
            <a href="#book" className="hover:text-[#EDF0F1]">
              Book Session
            </a>
          </nav>

          <a
            href="#book"
            className="inline-flex min-h-[44px] items-center justify-center bg-[#B08968] px-4 text-xs font-semibold uppercase tracking-wider text-[#0A0D0E] transition-colors hover:bg-[#C49C7B]"
          >
            Book Slot
          </a>
        </div>
      </header>

      <main>
        {/* Full-bleed atmospheric banner */}
        <section className="border-b border-[#1E2628]">
          <div className="relative h-[380px] w-full overflow-hidden sm:h-[460px] lg:h-[520px]">
            <img
              src="/images/nordic-recovery.jpg"
              alt="Stillness Athletic cedar wood sauna and cold plunge recovery suite"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A0D0E] via-[#0A0D0E]/55 to-[#0A0D0E]/20"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#B08968]">
                Lane 7, Koregaon Park · Pune
              </p>
              <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.06] tracking-tight text-[#EDF0F1] sm:text-5xl">
                Strength floor, dry sauna, and cold plunge.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C2CCCE] sm:text-base">
                A quiet training and recovery club built around hard barbell
                work, 90°C heat, and 4°C cold water.
              </p>
            </div>
          </div>

          {/* Metric strip */}
          <div className="border-t border-[#1E2628] bg-[#0F1416]">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[#1E2628] sm:grid-cols-4 sm:divide-y-0">
              <div className="px-4 py-4 sm:px-6">
                <p className="font-mono text-base font-medium text-[#B08968]">90°C</p>
                <p className="mt-0.5 text-xs text-[#94A0A4]">Finnish dry sauna</p>
              </div>
              <div className="px-4 py-4 sm:px-6">
                <p className="font-mono text-base font-medium text-[#B08968]">4°C</p>
                <p className="mt-0.5 text-xs text-[#94A0A4]">Cold plunge pools</p>
              </div>
              <div className="px-4 py-4 sm:px-6">
                <p className="font-mono text-base font-medium text-[#B08968]">40 min</p>
                <p className="mt-0.5 text-xs text-[#94A0A4]">Guided breathwork</p>
              </div>
              <div className="px-4 py-4 sm:px-6">
                <p className="font-mono text-base font-medium text-[#B08968]">4 racks</p>
                <p className="mt-0.5 text-xs text-[#94A0A4]">Open strength floor</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contrast therapy guide */}
        <section id="protocol" className="border-b border-[#1E2628] scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#B08968]">
              Contrast Therapy Guide
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1]">
              How a standard session runs.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROTOCOL.map((step) => (
                <div
                  key={step.index}
                  className="border border-[#1E2628] bg-[#101517] p-6"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#94A0A4]">
                    <span className="text-[#B08968]">{step.index}</span>
                    <span>
                      {step.temp} · {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#EDF0F1]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A0A4]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership with Monthly / Annual toggle */}
        <section id="membership" className="border-b border-[#1E2628] scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#B08968]">
                  Membership
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1]">
                  Simple club rates.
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
                  className={`min-h-[44px] px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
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
                  className={`min-h-[44px] px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    billing === "annual"
                      ? "bg-[#B08968] text-[#0A0D0E]"
                      : "text-[#94A0A4] hover:text-[#EDF0F1]"
                  }`}
                >
                  Annual (Save 17%)
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PLANS.map((plan) => {
                const shownPrice =
                  plan.flat || billing === "monthly"
                    ? plan.monthly
                    : plan.annualPerMonth;
                const savings =
                  !plan.flat && billing === "annual"
                    ? (plan.monthly - plan.annualPerMonth) * 12
                    : 0;
                return (
                  <div
                    key={plan.name}
                    className={`flex flex-col justify-between border p-6 ${
                      plan.featured
                        ? "border-[#B08968] bg-[#141A1C]"
                        : "border-[#1E2628] bg-[#101517]"
                    }`}
                  >
                    <div>
                      <p className="text-base font-semibold text-[#EDF0F1]">
                        {plan.name}
                      </p>
                      <p className="mt-4 font-mono text-3xl font-medium text-[#EDF0F1]">
                        {formatINR(shownPrice)}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#94A0A4]">
                        {plan.flat
                          ? "one-time pack"
                          : billing === "annual"
                            ? `per month, billed annually (save ${formatINR(savings)})`
                            : "per month, no lock-in"}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#94A0A4]">
                        {plan.note}
                      </p>
                    </div>
                    <a
                      href="#book"
                      className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center text-xs font-semibold uppercase tracking-wider transition-colors ${
                        plan.featured
                          ? "bg-[#B08968] text-[#0A0D0E] hover:bg-[#C49C7B]"
                          : "border border-[#263033] text-[#EDF0F1] hover:border-[#B08968]"
                      }`}
                    >
                      Try a session first
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Book Recovery Session Slot Picker */}
        <section id="book" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 pb-24 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#B08968]">
                  Session Booking
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#EDF0F1]">
                  Reserve a recovery slot.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#94A0A4]">
                  Towels, sandals, and electrolyte water are provided at check-in.
                  Bring swimwear for the cold plunge and sauna suite.
                </p>
                <p className="mt-6 font-mono text-xs text-[#94A0A4]">
                  Open daily 06:00 AM – 09:30 PM · Lane 7, Koregaon Park, Pune
                </p>
              </div>

              <div className="lg:col-span-7">
                {confirmed ? (
                  <div className="border border-[#B08968] bg-[#101517] p-6 sm:p-8">
                    <div className="flex h-8 w-8 items-center justify-center bg-[#B08968] text-[#0A0D0E]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#EDF0F1]">
                      Slot held (demo)
                    </h3>
                    <p className="mt-2 text-sm text-[#94A0A4]">
                      {name}, your request for {sessionType} on {day} at {slot}{" "}
                      is logged for {phone}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setPhone("");
                        setConfirmed(false);
                      }}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#263033] px-5 text-xs font-semibold uppercase tracking-wider text-[#EDF0F1]"
                    >
                      Change booking
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleBooking}
                    className="space-y-5 border border-[#1E2628] bg-[#101517] p-5 sm:p-8"
                  >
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
                      <span className="mb-2 block text-xs uppercase tracking-wider text-[#94A0A4]">
                        Day
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {RECOVERY_DAYS.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDay(d)}
                            className={`min-h-[44px] border px-4 font-mono text-xs transition-colors ${
                              day === d
                                ? "border-[#B08968] bg-[#B08968] text-[#0A0D0E]"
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
                      <div className="flex flex-wrap gap-2">
                        {RECOVERY_SLOTS.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSlot(s)}
                            className={`min-h-[44px] border px-3.5 font-mono text-xs transition-colors ${
                              slot === s
                                ? "border-[#EDF0F1] bg-[#EDF0F1] text-[#0A0D0E]"
                                : "border-[#263033] bg-[#0A0D0E] text-[#94A0A4] hover:border-[#4B5A5E]"
                            }`}
                          >
                            {s}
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

                    {error && <p className="text-xs text-[#B08968]">{error}</p>}

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#B08968] px-6 text-sm font-semibold text-[#0A0D0E] transition-colors hover:bg-[#C49C7B] sm:w-auto"
                    >
                      Book {day} · {slot}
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
