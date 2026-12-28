"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  FAQ_ITEMS,
  INVESTMENT_TIERS,
  SPRINT_STEPS,
  type PackageId,
} from "@/data/gyms";
import { Reveal } from "@/components/PortfolioShowcaseClient";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const FLAGSHIP_COST = 65000;

const ROI_PRESETS = [
  { label: "Neighborhood Gym", fee: 2000, signups: 12 },
  { label: "Flagship Club", fee: 3500, signups: 10 },
  { label: "Boutique / PT", fee: 8000, signups: 5 },
];

/* -------------------------------------------------------------------------- */
/* Interactive January Revenue Calculator                                      */
/* -------------------------------------------------------------------------- */

export function JanuaryRoiCalculator() {
  const [monthlyFee, setMonthlyFee] = useState(3500);
  const [extraSignups, setExtraSignups] = useState(10);

  const addedMonthly = monthlyFee * extraSignups;
  const annualImpact = addedMonthly * 12;
  const exactBreakEvenMonths = FLAGSHIP_COST / addedMonthly;
  const membersToBreakEven = Math.ceil(FLAGSHIP_COST / monthlyFee);

  const breakEvenLabel =
    exactBreakEvenMonths < 1
      ? `~${Math.max(1, Math.round(exactBreakEvenMonths * 30))} days`
      : exactBreakEvenMonths < 1.1
        ? "~1 month"
        : `~${exactBreakEvenMonths.toFixed(1)} months`;

  const feePercent = ((monthlyFee - 1500) / (12000 - 1500)) * 100;
  const signupPercent = ((extraSignups - 3) / (30 - 3)) * 100;

  // Build 6-checkpoint cumulative bars (M1, M2, M3, M6, M9, M12)
  const checkpoints = [
    { label: "M1", months: 1 },
    { label: "M2", months: 2 },
    { label: "M3", months: 3 },
    { label: "M6", months: 6 },
    { label: "M9", months: 9 },
    { label: "M12", months: 12 },
  ];

  return (
    <section
      id="roi"
      className="relative overflow-hidden border-b border-[#26262B] bg-[#0B0B0F] scroll-mt-14 sm:scroll-mt-16"
    >
      <div
        className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-[#E05A2B]/8 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F59E0B]">
                January Revenue Calculator
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#F2F1EC] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                See what a few extra sign-ups add up to.
              </h2>
            </div>

            {/* Quick scenario presets */}
            <div className="flex flex-wrap gap-2">
              {ROI_PRESETS.map((preset) => {
                const active =
                  monthlyFee === preset.fee && extraSignups === preset.signups;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setMonthlyFee(preset.fee);
                      setExtraSignups(preset.signups);
                    }}
                    className={`min-h-[38px] rounded-full border px-3.5 font-mono text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] ${
                      active
                        ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                        : "border-[#2B2B35] bg-[#121217] text-[#B5B9C3] hover:border-[#4F4F5E] hover:text-[#F2F1EC]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Sliders panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#26262E] bg-[#111116] p-5 sm:p-8 lg:col-span-5">
            <div className="space-y-8">
              {/* Slider 1: Average Monthly Fee */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="roi-fee-slider"
                    className="text-sm font-semibold text-[#F2F1EC]"
                  >
                    Average Monthly Fee
                  </label>
                  <output
                    htmlFor="roi-fee-slider"
                    className="font-mono text-2xl font-bold tracking-tight text-[#F59E0B] sm:text-3xl"
                  >
                    {inrFormatter.format(monthlyFee)}
                  </output>
                </div>
                <div className="mt-4 py-2">
                  <input
                    id="roi-fee-slider"
                    type="range"
                    min={1500}
                    max={12000}
                    step={500}
                    value={monthlyFee}
                    onChange={(e) => setMonthlyFee(Number(e.target.value))}
                    className="forge-slider"
                    style={{
                      background: `linear-gradient(to right, #E05A2B 0%, #F59E0B ${feePercent}%, #23232C ${feePercent}%, #23232C 100%)`,
                    }}
                  />
                </div>
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#9CA0AA]">
                  <span>₹1,500</span>
                  <span>₹6,500</span>
                  <span>₹12,000</span>
                </div>
              </div>

              {/* Slider 2: Extra Sign-Ups */}
              <div className="border-t border-[#22222A] pt-7">
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="roi-signups-slider"
                    className="text-sm font-semibold text-[#F2F1EC]"
                  >
                    Extra Sign-Ups / Month
                  </label>
                  <output
                    htmlFor="roi-signups-slider"
                    className="font-mono text-2xl font-bold tracking-tight text-[#F2F1EC] sm:text-3xl"
                  >
                    +{extraSignups}
                  </output>
                </div>
                <p className="mt-1 text-xs text-[#9CA0AA]">
                  New walk-ins or trial bookings converted from the website
                </p>
                <div className="mt-3 py-2">
                  <input
                    id="roi-signups-slider"
                    type="range"
                    min={3}
                    max={30}
                    step={1}
                    value={extraSignups}
                    onChange={(e) => setExtraSignups(Number(e.target.value))}
                    className="forge-slider"
                    style={{
                      background: `linear-gradient(to right, #E05A2B 0%, #F59E0B ${signupPercent}%, #23232C ${signupPercent}%, #23232C 100%)`,
                    }}
                  />
                </div>
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#9CA0AA]">
                  <span>3 members</span>
                  <span>15</span>
                  <span>30 members</span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#24242D] bg-[#0B0B0F] p-3.5 text-xs text-[#B5B9C3]">
              <p className="flex items-center justify-between gap-2">
                <span>Benchmark build scope</span>
                <span className="font-mono font-semibold text-[#F2F1EC]">
                  Flagship Club · ₹65,000
                </span>
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-[#9CA0AA]">
                About {membersToBreakEven} single-month fees cover the full
                Flagship investment.
              </p>
            </div>
          </div>

          {/* Live Outputs panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#32323E] bg-[#0E0E13] p-5 sm:p-8 lg:col-span-7">
            <div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#2B2B35] bg-[#14141B] p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA0AA]">
                    Added Monthly Revenue
                  </p>
                  <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-[#F2F1EC] sm:text-4xl">
                    {inrFormatter.format(addedMonthly)}
                  </p>
                  <p className="mt-1.5 text-xs text-[#9CA0AA]">
                    {extraSignups} members × {inrFormatter.format(monthlyFee)}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E05A2B]/45 bg-[#171210] p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                    Estimated Break-Even
                  </p>
                  <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-[#F2F1EC] sm:text-4xl">
                    {breakEvenLabel}
                  </p>
                  <p className="mt-1.5 text-xs text-[#D4D6DC]">
                    vs. Flagship Club (₹65,000)
                  </p>
                </div>
              </div>

              {/* Hero annual projection */}
              <div className="mt-4 flex flex-col gap-2 rounded-xl border border-[#2B2B35] bg-gradient-to-br from-[#14141B] to-[#0E0E12] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2DD4BF]">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Projected Annual Impact</span>
                  </div>
                  <p className="mt-2 font-mono text-4xl font-bold tracking-tight text-[#F2F1EC] sm:text-5xl">
                    {inrFormatter.format(annualImpact)}
                  </p>
                </div>
                <p className="font-mono text-[11px] text-[#9CA0AA] sm:text-right">
                  {Math.round((annualImpact / FLAGSHIP_COST) * 10) / 10}× the
                  ₹65,000 build scope
                </p>
              </div>

              {/* Pure-CSS 12-month trajectory bar strip */}
              <div className="mt-6">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#9CA0AA]">
                  <span>Cumulative added revenue vs. ₹65k scope</span>
                  <span className="text-[#F59E0B]">12-month horizon</span>
                </div>
                <div className="grid grid-cols-6 gap-2 sm:gap-3">
                  {checkpoints.map((cp) => {
                    const cumulative = addedMonthly * cp.months;
                    const heightPct = Math.max(
                      12,
                      Math.min(100, (cumulative / annualImpact) * 100)
                    );
                    const paidOff = cumulative >= FLAGSHIP_COST;
                    return (
                      <div key={cp.label} className="flex flex-col items-center">
                        <div className="flex h-24 w-full items-end overflow-hidden rounded-lg border border-[#22222B] bg-[#09090C] p-1">
                          <div
                            className={`w-full rounded-[4px] transition-all duration-300 ${
                              paidOff
                                ? "bg-gradient-to-t from-[#E05A2B] to-[#F59E0B]"
                                : "bg-[#3A3A48]"
                            }`}
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span
                          className={`mt-1.5 font-mono text-[10px] font-semibold ${
                            paidOff ? "text-[#F2F1EC]" : "text-[#9CA0AA]"
                          }`}
                        >
                          {cp.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#22222A] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-[11px] leading-relaxed text-[#9CA0AA]">
                Illustrative estimate using your inputs — actual sign-ups depend
                on local demand and follow-up.
              </p>
              <a
                href="#plans"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#F2F1EC] px-5 text-xs font-bold text-[#09090B] transition-colors hover:bg-[#F59E0B]"
              >
                <span>See Fixed Plans</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 7-Day Launch Sprint Roadmap                                                 */
/* -------------------------------------------------------------------------- */

export function LaunchSprintRoadmap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SPRINT_STEPS[activeIndex] ?? SPRINT_STEPS[0];

  return (
    <section
      id="process"
      className="border-b border-[#26262B] bg-[#09090B] scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
                Launch Sprint Roadmap
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#F2F1EC] sm:text-4xl">
                From brief to live site in 7 to 14 days.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#B5B9C3]">
              Tap any phase to see exact deliverables and what you need to send.
            </p>
          </div>
        </Reveal>

        {/* Interactive step selector strip */}
        <div
          role="tablist"
          aria-label="Launch sprint phases"
          className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {SPRINT_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group flex min-h-[82px] flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] ${
                  isActive
                    ? "border-[#2DD4BF]/70 bg-[#0D1A1A] shadow-[0_14px_32px_-20px_rgba(45,212,191,0.5)]"
                    : "border-[#26262E] bg-[#111115] hover:border-[#42424F]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? "text-[#2DD4BF]" : "text-[#9CA0AA]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? "bg-[#2DD4BF] font-bold text-[#06201E]"
                        : "bg-[#1A1A22] text-[#B5B9C3]"
                    }`}
                  >
                    {step.dayRange}
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-sm font-bold leading-tight sm:text-base ${
                    isActive ? "text-[#F2F1EC]" : "text-[#C9CCD4]"
                  }`}
                >
                  {step.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active phase detail card */}
        <div
          key={current.number}
          className="card-swap-enter mt-5 overflow-hidden rounded-2xl border border-[#2C2C38] bg-[#101015] p-5 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/35 bg-[#0A1D1D] px-3 py-1 font-mono text-[11px] font-semibold text-[#5EEAD4]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Step {current.number} · {current.dayRange}
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F2F1EC] sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B5B9C3] sm:text-base">
                {current.summary}
              </p>

              <div className="mt-5 inline-flex max-w-full items-start gap-2.5 rounded-xl border border-[#272732] bg-[#0B0B0F] px-3.5 py-3">
                <Layers
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA0AA]">
                    What you send
                  </p>
                  <p className="text-xs font-medium text-[#F2F1EC] sm:text-sm">
                    {current.ownerInput}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#262630] bg-[#0A0A0E] p-4 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#9CA0AA]">
                  Deliverables in this phase
                </p>
                <ul className="mt-4 space-y-3">
                  {current.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-lg border border-[#1E1E26] bg-[#121218] px-3.5 py-3 text-sm font-medium text-[#F2F1EC]"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2DD4BF]/15 text-[#2DD4BF]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Transparent Investment Packages                                             */
/* -------------------------------------------------------------------------- */

export function InvestmentTiers() {
  const handleSelectTier = (packageId: PackageId) => {
    window.dispatchEvent(
      new CustomEvent<PackageId>("forge:select-package", { detail: packageId })
    );
  };

  return (
    <section
      id="plans"
      className="relative border-b border-[#26262B] bg-[#0C0C10] scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E05A2B]">
                Investment Packages
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#F2F1EC] sm:text-4xl">
                Fixed scope. Zero surprise invoices.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#2C2C36] bg-[#14141A] px-3.5 py-2 font-mono text-[11px] text-[#D4D6DC]">
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#2DD4BF]"
                aria-hidden="true"
              />
              <span>Full code &amp; domain ownership</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {INVESTMENT_TIERS.map((tier) => {
            const isFeatured = Boolean(tier.featured);
            return (
              <article
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-colors sm:p-7 ${
                  isFeatured
                    ? "border-[#E05A2B] bg-gradient-to-b from-[#1A1411] via-[#131217] to-[#101014] shadow-[0_24px_60px_-28px_rgba(224,90,43,0.45)]"
                    : "border-[#26262E] bg-[#111115] hover:border-[#3D3D4A]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B5B9C3]">
                      {tier.timeline}
                    </span>
                    {tier.badge && (
                      <span className="rounded-full bg-[#E05A2B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#09090B]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#F2F1EC]">
                    {tier.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-bold tracking-tight text-[#F2F1EC]">
                      {tier.price}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[#9CA0AA]">
                    {tier.cadence}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#B5B9C3]">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#24242D] pt-5">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#E2E3E8]"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? "text-[#F59E0B]" : "text-[#2DD4BF]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={() => handleSelectTier(tier.id)}
                  className={`mt-7 inline-flex min-h-[52px] w-full items-center justify-between rounded-xl px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] ${
                    isFeatured
                      ? "bg-[#E05A2B] text-[#09090B] hover:bg-[#EB6B3F]"
                      : "border border-[#343440] bg-[#18181F] text-[#F2F1EC] hover:border-[#F2F1EC]"
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Buyer FAQ Accordion                                                         */
/* -------------------------------------------------------------------------- */

export function BuyerFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-[#26262B] bg-[#09090B] scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F59E0B]">
              Buyer FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#F2F1EC] sm:text-4xl">
              Clear answers before you book.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[#23232B] overflow-hidden rounded-2xl border border-[#26262E] bg-[#101014]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#15151C] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E05A2B] sm:px-6"
                >
                  <span className="text-sm font-semibold text-[#F2F1EC] sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 border-[#E05A2B] bg-[#E05A2B]/15 text-[#F59E0B]"
                        : "border-[#2D2D38] bg-[#17171F] text-[#B5B9C3]"
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div
                  id={panelId}
                  className="faq-panel"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div className="faq-panel-inner">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#B5B9C3] sm:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
