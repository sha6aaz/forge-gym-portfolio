"use client";

import { useState, useEffect } from "react";
import { X, Check, MapPin, Clock, Phone } from "lucide-react";
import { BackToPortfolio } from "@/components/BackToPortfolio";

interface EquipmentItem {
  category: string;
  spec: string;
  qty: string;
  note: string;
}

interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  detail: string;
  featured?: boolean;
}

const EQUIPMENT: EquipmentItem[] = [
  {
    category: "Calibrated Plates",
    spec: "Competition steel kilos (25kg to 0.25kg)",
    qty: "2,400 kg",
    note: "Color-coded, narrow tolerance",
  },
  {
    category: "Power & Combo Racks",
    spec: "Heavy 3x3 steel competition racks",
    qty: "10 units",
    note: "Westside hole spacing, safety straps",
  },
  {
    category: "Deadlift Platforms",
    spec: "Oak insert with 40mm shock rubber",
    qty: "6 platforms",
    note: "Dedicated band pegs & deadlift jacks",
  },
  {
    category: "Barbells",
    spec: "Power, stiff, deadlift, SSB, Swiss & trap bars",
    qty: "22 bars",
    note: "29mm aggressive knurl power bars",
  },
  {
    category: "Chalk Bar",
    spec: "Block & loose magnesium carbonate bowls",
    qty: "3 stations",
    note: "Refilled daily, included in every pass",
  },
  {
    category: "Dumbbells & Cables",
    spec: "Urethane dumbbells + belt squat + reverse hyper",
    qty: "2.5 – 60 kg",
    note: "Dual heavy stack cable columns",
  },
];

const PLANS: MembershipPlan[] = [
  {
    id: "day-pass",
    name: "Day Pass",
    price: "₹600",
    period: "single entry",
    detail: "Full floor access, chalk, locker, and shower. Valid 5:30 AM to 11 PM.",
  },
  {
    id: "monthly",
    name: "Monthly",
    price: "₹3,500",
    period: "per month",
    detail: "Unlimited lifting hours, no contract lock-in, platform booking included.",
    featured: true,
  },
  {
    id: "6-months",
    name: "6 Months",
    price: "₹18,000",
    period: "₹3,000 / mo",
    detail: "Half-year membership with one 14-day travel freeze and guest pass.",
  },
  {
    id: "annual",
    name: "Annual",
    price: "₹32,000",
    period: "₹2,667 / mo",
    detail: "Best rate for committed lifters. Includes two freezes and meet prep perks.",
  },
];

const TIME_SLOTS = ["06:00 AM", "08:30 AM", "12:00 PM", "05:30 PM", "08:00 PM"];

export function IronDistrictClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingType, setBookingType] = useState<"day-pass" | "tour">("day-pass");
  const [selectedPlan, setSelectedPlan] = useState("Day Pass");
  const [date, setDate] = useState("2026-12-30");
  const [slot, setSlot] = useState(TIME_SLOTS[3]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function openModal(type: "day-pass" | "tour", planName?: string) {
    setBookingType(type);
    setSelectedPlan(planName ?? (type === "day-pass" ? "Day Pass" : "Warehouse Tour"));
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
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#252529] bg-[#0C0C0E]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-5 w-1.5 bg-[#E05A2B]" aria-hidden="true" />
            <span className="text-base font-bold uppercase tracking-wider text-[#F1EFEA]">
              Iron District
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium uppercase tracking-widest text-[#9E9B93] md:flex">
            <a href="#equipment" className="hover:text-[#F1EFEA]">
              Equipment
            </a>
            <a href="#memberships" className="hover:text-[#F1EFEA]">
              Memberships
            </a>
            <a href="#hours" className="hover:text-[#F1EFEA]">
              Location
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openModal("day-pass", "Day Pass")}
            className="inline-flex min-h-[44px] items-center justify-center bg-[#E05A2B] px-4 text-xs font-semibold uppercase tracking-wider text-[#0C0C0E] transition-colors hover:bg-[#EB6B3F]"
          >
            Day Pass
          </button>
        </div>
      </header>

      <main>
        {/* Industrial asymmetric hero */}
        <section className="border-b border-[#252529]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-[#252529] px-4 py-10 sm:px-6 sm:py-14 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Lower Parel, Mumbai
                </p>
                <h1 className="mt-4 text-4xl font-bold uppercase leading-[1.02] tracking-tight text-[#F1EFEA] sm:text-5xl">
                  Built for heavy lifting.
                </h1>
                <p className="mt-5 text-sm leading-relaxed text-[#A8A59E] sm:text-base">
                  A raw powerlifting and strength warehouse with calibrated kilo
                  plates, ten competition racks, and zero distractions. Chalk is
                  encouraged.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <button
                  type="button"
                  onClick={() => openModal("day-pass", "Day Pass")}
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#E05A2B] px-6 text-sm font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EB6B3F]"
                >
                  Book a Day Pass (₹600)
                </button>
                <button
                  type="button"
                  onClick={() => openModal("tour", "Warehouse Tour")}
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#323238] bg-[#141418] px-6 text-sm font-medium text-[#F1EFEA] transition-colors hover:border-[#F1EFEA]"
                >
                  Book a Tour
                </button>
              </div>
            </div>

            <div className="relative lg:col-span-7">
              <div className="aspect-[16/11] w-full overflow-hidden bg-[#141418] lg:h-full lg:aspect-auto">
                <img
                  src="/images/iron-district.jpg"
                  alt="Iron District powerlifting floor with calibrated plates and heavy steel racks"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="grid grid-cols-3 divide-x divide-[#252529] border-t border-[#252529] bg-[#121215]">
                <div className="px-3 py-3.5 sm:px-5">
                  <p className="font-mono text-base font-medium text-[#F1EFEA] sm:text-lg">
                    8,500
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-[#9E9B93]">
                    Sq ft floor
                  </p>
                </div>
                <div className="px-3 py-3.5 sm:px-5">
                  <p className="font-mono text-base font-medium text-[#F1EFEA] sm:text-lg">
                    10
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-[#9E9B93]">
                    Combo racks
                  </p>
                </div>
                <div className="px-3 py-3.5 sm:px-5">
                  <p className="font-mono text-base font-medium text-[#F1EFEA] sm:text-lg">
                    2,400 kg
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-[#9E9B93]">
                    Kilo iron
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Equipment inventory specs */}
        <section id="equipment" className="border-b border-[#252529] scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Floor Inventory
                </p>
                <h2 className="mt-2 text-2xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-3xl">
                  Equipment specs
                </h2>
              </div>
              <p className="font-mono text-xs text-[#9E9B93]">
                Inspected weekly · Chalk bar free
              </p>
            </div>

            <div className="mt-8 border border-[#252529] bg-[#121215]">
              <div className="hidden grid-cols-12 border-b border-[#252529] bg-[#17171B] px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-[#9E9B93] md:grid">
                <span className="col-span-3">Station</span>
                <span className="col-span-4">Specification</span>
                <span className="col-span-2">Count</span>
                <span className="col-span-3">Floor Note</span>
              </div>

              <div className="divide-y divide-[#252529]">
                {EQUIPMENT.map((item) => (
                  <div
                    key={item.category}
                    className="grid grid-cols-1 gap-2 px-4 py-4 sm:px-5 md:grid-cols-12 md:items-center md:gap-4"
                  >
                    <p className="text-sm font-semibold text-[#F1EFEA] md:col-span-3">
                      {item.category}
                    </p>
                    <p className="text-sm text-[#B7B4AD] md:col-span-4">
                      {item.spec}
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

        {/* Memberships */}
        <section id="memberships" className="border-b border-[#252529] scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
              Transparent Rates
            </p>
            <h2 className="mt-2 text-2xl font-bold uppercase tracking-tight text-[#F1EFEA] sm:text-3xl">
              Membership plans
            </h2>
            <p className="mt-2 text-sm text-[#9E9B93]">
              All prices include GST. Zero joining fees.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between border p-5 sm:p-6 ${
                    plan.featured
                      ? "border-[#E05A2B] bg-[#161414]"
                      : "border-[#252529] bg-[#121215]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold uppercase tracking-wide text-[#F1EFEA]">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="bg-[#E05A2B] px-2 py-0.5 font-mono text-[10px] font-medium uppercase text-[#0C0C0E]">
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
                    <p className="mt-4 text-sm leading-relaxed text-[#B7B4AD]">
                      {plan.detail}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal("day-pass", plan.name)}
                    className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center text-sm font-semibold transition-colors ${
                      plan.featured
                        ? "bg-[#E05A2B] text-[#0C0C0E] hover:bg-[#EB6B3F]"
                        : "border border-[#323238] bg-[#18181D] text-[#F1EFEA] hover:border-[#F1EFEA]"
                    }`}
                  >
                    {plan.id === "day-pass" ? "Book day pass" : "Enquire now"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Hours */}
        <section id="hours" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-14 pb-24 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 border border-[#252529] bg-[#121215] p-6 sm:grid-cols-3 sm:p-8">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F1EFEA]">
                    Address
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9E9B93]">
                    Shed 4, Mathuradas Mill Compound, Lower Parel, Mumbai 400013
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F1EFEA]">
                    Hours
                  </h3>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#9E9B93]">
                    Mon – Sat: 05:30 AM – 11:00 PM
                    <br />
                    Sunday: 07:00 AM – 08:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E05A2B]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F1EFEA]">
                    Front Desk
                  </h3>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#9E9B93]">
                    +91 22 4000 8821
                    <br />
                    desk@irondistrict-demo.in
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="iron-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md border border-[#323238] bg-[#121215] p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#252529] pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#E05A2B]">
                  Iron District · Mumbai
                </p>
                <h2
                  id="iron-modal-title"
                  className="mt-1 text-lg font-bold text-[#F1EFEA]"
                >
                  {bookingType === "day-pass"
                    ? "Book a Day Pass"
                    : "Schedule a Warehouse Tour"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="flex h-11 w-11 items-center justify-center border border-[#252529] text-[#9E9B93] hover:border-[#F1EFEA] hover:text-[#F1EFEA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {confirmed ? (
              <div className="py-6">
                <div className="flex h-9 w-9 items-center justify-center bg-[#E05A2B] text-[#0C0C0E]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F1EFEA]">
                  Booking saved (demo)
                </h3>
                <p className="mt-2 text-sm text-[#9E9B93]">
                  We held a {selectedPlan} request for {name} on {date} at{" "}
                  {slot}. Pay at the desk when you arrive.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center bg-[#E05A2B] text-sm font-semibold text-[#0C0C0E]"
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
                    className={`min-h-[44px] border text-xs font-semibold uppercase tracking-wider ${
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
                    className={`min-h-[44px] border text-xs font-semibold uppercase tracking-wider ${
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
                    className="min-h-[46px] w-full border border-[#252529] bg-[#0C0C0E] px-3 text-base text-[#F1EFEA] placeholder:text-[#5B5B61] focus:border-[#E05A2B] focus:outline-none"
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
                    className="min-h-[46px] w-full border border-[#252529] bg-[#0C0C0E] px-3 text-base text-[#F1EFEA] placeholder:text-[#5B5B61] focus:border-[#E05A2B] focus:outline-none"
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
                      className="min-h-[46px] w-full border border-[#252529] bg-[#0C0C0E] px-3 text-base text-[#F1EFEA] focus:border-[#E05A2B] focus:outline-none"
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
                      className="min-h-[46px] w-full border border-[#252529] bg-[#0C0C0E] px-3 text-base text-[#F1EFEA] focus:border-[#E05A2B] focus:outline-none"
                    >
                      {TIME_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && <p className="text-xs text-[#E05A2B]">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#E05A2B] text-sm font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EB6B3F]"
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
