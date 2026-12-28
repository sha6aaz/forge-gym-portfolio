"use client";

import { useState } from "react";
import { Check } from "lucide-react";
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

const DAYS: DayKey[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const CATEGORIES: Category[] = ["All", "Boxing", "HIIT", "Turf"];

const SCHEDULE: GymClass[] = [
  { id: "m1", day: "Mon", time: "06:30", title: "Heavy Bag Fundamentals", category: "Boxing", coach: "Vikram", duration: "45 min", spots: 5 },
  { id: "m2", day: "Mon", time: "07:30", title: "Red Zone Intervals", category: "HIIT", coach: "Meera", duration: "40 min", spots: 3 },
  { id: "m3", day: "Mon", time: "18:30", title: "Sled & Carry Circuit", category: "Turf", coach: "Karthik", duration: "50 min", spots: 6 },
  { id: "m4", day: "Mon", time: "19:45", title: "Pad Work & Conditioning", category: "Boxing", coach: "Vikram", duration: "45 min", spots: 2 },
  { id: "t1", day: "Tue", time: "06:30", title: "Metcon Engine", category: "HIIT", coach: "Meera", duration: "45 min", spots: 4 },
  { id: "t2", day: "Tue", time: "07:30", title: "Turf Speed & Agilities", category: "Turf", coach: "Karthik", duration: "45 min", spots: 7 },
  { id: "t3", day: "Tue", time: "18:30", title: "Technical Sparring Prep", category: "Boxing", coach: "Vikram", duration: "55 min", spots: 3 },
  { id: "w1", day: "Wed", time: "06:30", title: "Row, Ski & Kettlebell", category: "HIIT", coach: "Meera", duration: "45 min", spots: 5 },
  { id: "w2", day: "Wed", time: "18:00", title: "Bag Power Rounds", category: "Boxing", coach: "Vikram", duration: "45 min", spots: 4 },
  { id: "w3", day: "Wed", time: "19:15", title: "Heavy Turf Relay", category: "Turf", coach: "Karthik", duration: "50 min", spots: 8 },
  { id: "th1", day: "Thu", time: "06:30", title: "Boxing Footwork & Core", category: "Boxing", coach: "Vikram", duration: "45 min", spots: 6 },
  { id: "th2", day: "Thu", time: "07:30", title: "Threshold Conditioning", category: "HIIT", coach: "Meera", duration: "40 min", spots: 2 },
  { id: "th3", day: "Thu", time: "19:00", title: "Sandbag & Prowler", category: "Turf", coach: "Karthik", duration: "50 min", spots: 4 },
  { id: "f1", day: "Fri", time: "06:30", title: "Friday Fight Club", category: "Boxing", coach: "Vikram", duration: "50 min", spots: 3 },
  { id: "f2", day: "Fri", time: "18:30", title: "All-Out HIIT 45", category: "HIIT", coach: "Meera", duration: "45 min", spots: 5 },
  { id: "f3", day: "Fri", time: "19:45", title: "Team Turf Grinder", category: "Turf", coach: "Karthik", duration: "50 min", spots: 6 },
  { id: "s1", day: "Sat", time: "08:00", title: "Open Bag Lab", category: "Boxing", coach: "Vikram", duration: "60 min", spots: 7 },
  { id: "s2", day: "Sat", time: "09:30", title: "Weekend Turf Engine", category: "Turf", coach: "Karthik", duration: "60 min", spots: 4 },
  { id: "s3", day: "Sat", time: "11:00", title: "Sweat & Recover HIIT", category: "HIIT", coach: "Meera", duration: "45 min", spots: 6 },
];

const PACKS = [
  { name: "Drop-In", price: "₹750", note: "1 class · wraps included" },
  { name: "10-Class Pack", price: "₹6,200", note: "Valid 60 days · ₹620/class" },
  { name: "Unlimited Monthly", price: "₹4,200", note: "All formats · cancel anytime", highlight: true },
  { name: "Annual Unlimited", price: "₹42,000", note: "₹3,500/mo · gloves included" },
];

export function PulseConditioningClient() {
  const [activeDay, setActiveDay] = useState<DayKey>("Mon");
  const [category, setCategory] = useState<Category>("All");
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [trialName, setTrialName] = useState("");
  const [trialPhone, setTrialPhone] = useState("");
  const [trialFormat, setTrialFormat] = useState("Boxing");
  const [trialError, setTrialError] = useState("");
  const [trialSent, setTrialSent] = useState(false);

  const visibleClasses = SCHEDULE.filter(
    (c) => c.day === activeDay && (category === "All" || c.category === category)
  );

  function toggleReserve(id: string) {
    setReservedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
    <div className="min-h-screen overflow-x-hidden bg-[#090B0E] text-[#F3F4F6]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#1E232B] bg-[#090B0E]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 bg-[#DC2626]" aria-hidden="true" />
            <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#F3F4F6]">
              Pulse Conditioning
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium uppercase tracking-wider text-[#9CA3AF] md:flex">
            <a href="#timetable" className="hover:text-[#F3F4F6]">
              Timetable
            </a>
            <a href="#packs" className="hover:text-[#F3F4F6]">
              Class Packs
            </a>
            <a href="#trial" className="hover:text-[#F3F4F6]">
              First Class
            </a>
          </nav>

          <a
            href="#trial"
            className="inline-flex min-h-[44px] items-center justify-center bg-[#DC2626] px-4 text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] transition-colors hover:bg-[#EF4444]"
          >
            Free Trial
          </a>
        </div>
      </header>

      <main>
        {/* Split Hero */}
        <section className="border-b border-[#1E232B]">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="border-l-2 border-[#DC2626] pl-5 lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#DC2626]">
                  100ft Road, Indiranagar · Bengaluru
                </p>
                <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-[#F3F4F6] sm:text-5xl">
                  Boxing, HIIT, and heavy turf.
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                  Structured 45-minute conditioning sessions coached in small
                  groups. Show up, wrap your hands, hit the clock.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#timetable"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#DC2626] px-6 text-sm font-semibold text-[#F3F4F6] hover:bg-[#EF4444]"
                  >
                    See timetable
                  </a>
                  <a
                    href="#trial"
                    className="inline-flex min-h-[48px] items-center justify-center border border-[#2A303B] bg-[#11151B] px-6 text-sm font-medium text-[#F3F4F6] hover:border-[#F3F4F6]"
                  >
                    Book first class
                  </a>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#1E232B] pt-5">
                  <div>
                    <p className="font-mono text-lg font-medium text-[#F3F4F6]">18</p>
                    <p className="text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                      Heavy bags
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-lg font-medium text-[#F3F4F6]">24m</p>
                    <p className="text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                      Sled turf
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-lg font-medium text-[#F3F4F6]">16</p>
                    <p className="text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                      Max per class
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-[#1E232B] bg-[#11151B] lg:col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/pulse-conditioning.jpg"
                    alt="Pulse Conditioning heavy boxing bags and dark indoor turf lane"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Weekly Class Timetable */}
        <section id="timetable" className="border-b border-[#1E232B] scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#DC2626]">
                  Live Schedule
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
                  Weekly class timetable
                </h2>
              </div>
              <p className="font-mono text-xs text-[#9CA3AF]">
                {reservedIds.length} class{reservedIds.length === 1 ? "" : "es"} reserved
              </p>
            </div>

            {/* Filters */}
            <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
                    className={`min-h-[44px] shrink-0 border px-4 font-mono text-xs uppercase tracking-wider transition-colors ${
                      activeDay === day
                        ? "border-[#DC2626] bg-[#DC2626] text-[#F3F4F6]"
                        : "border-[#1E232B] bg-[#11151B] text-[#9CA3AF] hover:border-[#3A424F] hover:text-[#F3F4F6]"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[44px] border px-4 text-xs font-medium transition-colors ${
                      category === cat
                        ? "border-[#F3F4F6] bg-[#F3F4F6] text-[#090B0E]"
                        : "border-[#1E232B] bg-[#090B0E] text-[#9CA3AF] hover:border-[#3A424F] hover:text-[#F3F4F6]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Class list */}
            <div className="mt-6 divide-y divide-[#1E232B] border border-[#1E232B] bg-[#11151B]">
              {visibleClasses.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-[#9CA3AF]">
                  No {category} classes on {activeDay}. Choose another day or filter.
                </p>
              ) : (
                visibleClasses.map((item) => {
                  const isReserved = reservedIds.includes(item.id);
                  const spotsLeft = Math.max(0, item.spots - (isReserved ? 1 : 0));
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5"
                    >
                      <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                        <span className="w-14 shrink-0 font-mono text-base font-medium text-[#F3F4F6]">
                          {item.time}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-semibold text-[#F3F4F6]">
                              {item.title}
                            </h3>
                            <span className="border border-[#2A303B] bg-[#090B0E] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#DC2626]">
                              {item.category}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
                            Coach {item.coach} · {item.duration}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span
                          className={`font-mono text-xs ${
                            isReserved ? "text-[#F3F4F6]" : "text-[#9CA3AF]"
                          }`}
                        >
                          {isReserved
                            ? `Booked (${spotsLeft} left)`
                            : `${spotsLeft} spots left`}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleReserve(item.id)}
                          className={`inline-flex min-h-[44px] min-w-[116px] items-center justify-center border px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
                            isReserved
                              ? "border-[#F3F4F6] bg-[#F3F4F6] text-[#090B0E]"
                              : "border-[#DC2626] bg-[#DC2626] text-[#F3F4F6] hover:bg-[#EF4444]"
                          }`}
                        >
                          {isReserved ? "Reserved" : "Reserve"}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Packs & Trial */}
        <section id="packs" className="border-b border-[#1E232B] scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#DC2626]">
              Pricing
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
              Class packs &amp; memberships
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PACKS.map((pack) => (
                <div
                  key={pack.name}
                  className={`border p-5 sm:p-6 ${
                    pack.highlight
                      ? "border-[#DC2626] bg-[#161214]"
                      : "border-[#1E232B] bg-[#11151B]"
                  }`}
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#F3F4F6]">
                    {pack.name}
                  </p>
                  <p className="mt-3 font-mono text-3xl font-medium text-[#F3F4F6]">
                    {pack.price}
                  </p>
                  <p className="mt-2 text-xs text-[#9CA3AF]">{pack.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trial" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-14 pb-24 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 gap-8 border border-[#1E232B] bg-[#11151B] p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#DC2626]">
                  First Visit
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#F3F4F6] sm:text-3xl">
                  Book your trial class.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  Hand wraps and loaner gloves are provided free on your first
                  session. Arrive 10 minutes before start time.
                </p>
                <p className="mt-6 font-mono text-xs text-[#9CA3AF]">
                  828, 100ft Road, Indiranagar, Bengaluru 560038
                </p>
              </div>

              <div className="lg:col-span-7">
                {trialSent ? (
                  <div className="border border-[#2A303B] bg-[#090B0E] p-6">
                    <div className="flex h-8 w-8 items-center justify-center bg-[#DC2626] text-[#F3F4F6]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-[#F3F4F6]">
                      Trial pass requested (demo)
                    </h3>
                    <p className="mt-2 text-sm text-[#9CA3AF]">
                      {trialName}, your {trialFormat} trial request is logged for{" "}
                      {trialPhone}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setTrialName("");
                        setTrialPhone("");
                        setTrialSent(false);
                      }}
                      className="mt-5 inline-flex min-h-[44px] items-center justify-center border border-[#2A303B] px-5 text-xs font-semibold uppercase tracking-wider text-[#F3F4F6]"
                    >
                      Book another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleTrialSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="pulse-name"
                          className="mb-1.5 block text-xs uppercase tracking-wider text-[#9CA3AF]"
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
                          className="min-h-[48px] w-full border border-[#2A303B] bg-[#090B0E] px-3.5 text-base text-[#F3F4F6] placeholder:text-[#58606E] focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="pulse-phone"
                          className="mb-1.5 block text-xs uppercase tracking-wider text-[#9CA3AF]"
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
                          className="min-h-[48px] w-full border border-[#2A303B] bg-[#090B0E] px-3.5 text-base text-[#F3F4F6] placeholder:text-[#58606E] focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-xs uppercase tracking-wider text-[#9CA3AF]">
                        Preferred format
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {["Boxing", "HIIT", "Turf"].map((fmt) => (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setTrialFormat(fmt)}
                            className={`min-h-[46px] border text-xs font-semibold uppercase tracking-wider ${
                              trialFormat === fmt
                                ? "border-[#DC2626] bg-[#DC2626] text-[#F3F4F6]"
                                : "border-[#2A303B] bg-[#090B0E] text-[#9CA3AF]"
                            }`}
                          >
                            {fmt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {trialError && (
                      <p className="text-xs text-[#DC2626]">{trialError}</p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#DC2626] px-6 text-sm font-semibold uppercase tracking-wider text-[#F3F4F6] transition-colors hover:bg-[#EF4444] sm:w-auto"
                    >
                      Claim free trial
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
