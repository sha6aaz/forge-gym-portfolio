import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Flame, Snowflake } from "lucide-react";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PortfolioContactForm } from "@/components/PortfolioContactForm";
import {
  BeforeAfterToggle,
  FeaturesDeck,
  HeroDeck,
  MobileBottomDock,
  Reveal,
  ThemeSwitcherStage,
} from "@/components/PortfolioShowcaseClient";
import {
  BuyerFaqAccordion,
  InvestmentTiers,
  JanuaryRoiCalculator,
  LaunchSprintRoadmap,
} from "@/components/PortfolioStudioSections";
import { GYM_SITES, MARQUEE_ITEMS, STUDIO_METRICS } from "@/data/gyms";

export default function HomePage() {
  const [iron, pulse, apex, stillness] = GYM_SITES;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#09090B] text-[#F2F1EC]">
      <PortfolioHeader />

      <main>
        {/* 1. Mobile-First Flagship Hero */}
        <section
          id="hero"
          className="hero-atmosphere relative overflow-hidden border-b border-[#26262B] bg-[#09090B] scroll-mt-14"
        >
          {/* Pure CSS/SVG film-grain noise texture (zero external network requests) */}
          <div
            className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
            aria-hidden="true"
          />
          {/* Crisp architectural 1px vertical column hairlines */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-7xl -translate-x-1/2 border-x border-[#F2F1EC]/[0.05] arch-columns"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-14">
              {/* Left copy */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#32323D] bg-[#121217]/90 px-3.5 py-1.5 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="live-dot-ring absolute inline-flex h-full w-full rounded-full bg-[#F59E0B]" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F59E0B]" />
                  </span>
                  <span className="font-mono text-[11px] font-medium tracking-wide text-[#F2F1EC]">
                    3 January Build Slots Open
                  </span>
                </div>

                <h1 className="mt-5 text-[2.25rem] font-bold leading-[1.01] tracking-[-0.04em] text-[#F2F1EC] sm:text-5xl lg:text-[4rem]">
                  Websites that fill gyms before January ends.
                </h1>

                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#B5B9C3] sm:mt-5 sm:text-base">
                  Four sharp, phone-first gym concepts with clear pricing, live
                  timetables, and fast trial booking — built to turn clicks into
                  walk-ins.
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
                  <a
                    href="#vibe"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#E05A2B] px-7 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#EB6B3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B]"
                  >
                    <span>Explore Studio Inspector</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#32323D] bg-[#131319]/90 px-7 text-sm font-semibold text-[#F2F1EC] transition-colors hover:border-[#F2F1EC]/60 hover:bg-[#1A1A22]"
                  >
                    Book a Build
                  </a>
                </div>
              </div>

              {/* Right interactive 4-card preview deck */}
              <div className="lg:col-span-6">
                <HeroDeck />
              </div>
            </div>
          </div>
        </section>

        {/* Infinite CSS Marquee Ribbon */}
        <div
          className="marquee-wrapper overflow-hidden border-b border-[#26262B] bg-[#0F0F13] py-3"
          aria-label="Gym styles and capabilities"
        >
          <div className="marquee-track items-center gap-8 pr-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
              const dotColors = [
                "#F59E0B",
                "#EF4444",
                "#A88346",
                "#2DD4BF",
                "#E05A2B",
                "#F2F1EC",
              ];
              return (
                <div
                  key={`${item}-${idx}`}
                  className="flex shrink-0 items-center gap-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4D6DC] sm:text-xs"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: dotColors[idx % dotColors.length],
                    }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Studio Metrics Band */}
        <section
          aria-label="Studio metrics"
          className="border-b border-[#26262B] bg-[#0A0A0D]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-2 divide-x divide-y divide-[#22222A] sm:grid-cols-4 sm:divide-y-0">
              {STUDIO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="px-3 py-6 sm:px-6 sm:py-8 lg:px-8"
                >
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA0AA] sm:text-[11px]">
                    {metric.label}
                  </dt>
                  <dd className="mt-2 font-mono text-3xl font-bold tracking-[-0.04em] text-[#F2F1EC] sm:text-4xl lg:text-[2.75rem]">
                    {metric.value}
                  </dd>
                  <p className="mt-1 text-xs text-[#B5B9C3]">{metric.detail}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 2. Interactive "Tap the Vibe" Sticky Theme Switcher Stage */}
        <ThemeSwitcherStage />

        {/* 3. Four Full-Bleed Themed Scroll Chapters */}
        <div id="websites" className="scroll-mt-14 sm:scroll-mt-16">
          {/* Chapter 01 — Iron District (Brutalist Coal + Safety Amber) */}
          <section className="relative overflow-hidden bg-[#0A0A0A] text-[#F5F5F4]">
            <div className="hazard-strip h-2 w-full" aria-hidden="true" />
            <div className="pointer-events-none absolute right-2 top-6 select-none font-mono text-[7rem] font-bold leading-none text-[#F59E0B]/[0.07] sm:right-8 sm:text-[12rem] lg:text-[15rem]" aria-hidden="true">
              01
            </div>

            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
              <Reveal>
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="sm:pb-5 lg:col-span-6">
                    <div className="relative">
                      <Link
                        href={`/sites/${iron.slug}`}
                        className="group block overflow-hidden border-2 border-[#F59E0B] bg-[#0A0A0A] iron-shadow"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={iron.image}
                            alt={iron.imageAlt}
                            className={`h-full w-full object-cover ${iron.imagePosition} transition-transform duration-500 group-hover:scale-[1.03]`}
                          />
                          <span className="absolute left-0 top-0 bg-[#F59E0B] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                            01 · Iron Amber
                          </span>
                        </div>
                      </Link>

                      {/* Floating Brutalist Spec Ticket */}
                      <div className="mt-3 border-2 border-[#F59E0B] bg-[#0A0A0A] px-3.5 py-2.5 text-[#F5F5F4] shadow-[4px_4px_0_0_rgba(245,158,11,0.45)] sm:absolute sm:-bottom-5 sm:-right-4 sm:z-10 sm:mt-0 sm:min-w-[265px]">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                            {iron.ticket.eyebrow}
                          </span>
                          <span className="bg-[#F59E0B] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#0A0A0A]">
                            {iron.ticket.badge}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs font-bold tracking-tight text-[#F5F5F4]">
                          {iron.ticket.headline} · {iron.ticket.meta}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0 lg:col-span-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                      {iron.focus}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight text-[#F5F5F4] sm:text-5xl">
                      {iron.name}
                    </h2>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                      {iron.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-3 divide-x divide-[#2D2D2D] border border-[#2D2D2D] bg-[#121212]">
                      {iron.stats.map((stat) => (
                        <div key={stat.label} className="px-2.5 py-3 sm:px-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                            {stat.label}
                          </p>
                          <p className="mt-0.5 truncate text-xs font-bold text-[#F5F5F4] sm:text-sm">
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-5 border-l-2 border-[#F59E0B] pl-3.5 text-sm font-medium text-[#E4E4E7]">
                      {iron.ownerTakeaway}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={`/sites/${iron.slug}`}
                        className="inline-flex min-h-[52px] w-full items-center justify-between bg-[#F59E0B] px-6 text-sm font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:w-auto sm:min-w-[250px]"
                      >
                        <span>{iron.ctaLabel}</span>
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Chapter 02 — Pulse Conditioning (Midnight + Fight Red) */}
          <section className="relative overflow-hidden border-t border-[#1E1418] bg-[#05070B] text-white">
            <div
              className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#DC2626]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-2 top-6 select-none font-mono text-[7rem] font-bold leading-none text-[#EF4444]/[0.08] sm:left-8 sm:text-[12rem] lg:text-[15rem]"
              aria-hidden="true"
            >
              02
            </div>

            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
              <Reveal>
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="order-1 sm:pb-5 lg:order-2 lg:col-span-6">
                    <div className="relative">
                      <Link
                        href={`/sites/${pulse.slug}`}
                        className="pulse-glow group block overflow-hidden rounded-2xl border border-[#EF4444]/40 bg-[#0B0F18]"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={pulse.image}
                            alt={pulse.imageAlt}
                            className={`h-full w-full object-cover ${pulse.imagePosition} transition-transform duration-500 group-hover:scale-[1.03]`}
                          />
                          <span className="absolute left-3 top-3 rounded-full bg-[#DC2626] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                            02 · Pulse Red
                          </span>
                        </div>
                      </Link>

                      {/* Floating Dark Crimson Glass Ticket */}
                      <div className="mt-3 rounded-xl border border-[#EF4444]/50 bg-[#140A0E]/92 px-3.5 py-2.5 text-white shadow-[0_18px_40px_-16px_rgba(220,38,38,0.65)] backdrop-blur-md sm:absolute sm:-bottom-5 sm:-right-4 sm:z-10 sm:mt-0 sm:min-w-[260px]">
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                          <span className="font-semibold tracking-wider text-[#FCA5A5]">
                            {pulse.ticket.eyebrow}
                          </span>
                          <span className="rounded-full bg-[#DC2626] px-2 py-0.5 text-[9px] font-bold text-white">
                            {pulse.ticket.meta}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#DC2626] to-[#F87171]"
                            style={{
                              width: `${pulse.ticket.progressPercent ?? 83}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F87171]">
                      {pulse.focus}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                      {pulse.name}
                    </h2>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                      {pulse.summary}
                    </p>

                    {/* Live spot-count bar */}
                    <div className="mt-5 rounded-2xl border border-[#EF4444]/30 bg-[#0E111A] p-4">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-white">
                          6:30 PM Boxing Bags
                        </span>
                        <span className="rounded-full bg-[#DC2626] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                          3 spots left
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[83%] rounded-full bg-gradient-to-r from-[#DC2626] to-[#F87171]" />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {pulse.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-white/10 bg-[#0C1018] px-2.5 py-3 sm:px-3.5"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                            {stat.label}
                          </p>
                          <p className="mt-0.5 truncate text-xs font-bold text-white sm:text-sm">
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-5 text-sm font-medium text-[#E2E8F0]">
                      {pulse.ownerTakeaway}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={`/sites/${pulse.slug}`}
                        className="inline-flex min-h-[52px] w-full items-center justify-between rounded-full bg-[#DC2626] px-6 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F87171] sm:w-auto sm:min-w-[260px]"
                      >
                        <span>{pulse.ctaLabel}</span>
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Chapter 03 — Apex Private Training (LIGHT WARM STONE LUXURY BAND) */}
          <section className="relative overflow-hidden border-y border-[#A88346]/45 bg-[#F4F1EA] text-[#171411]">
            <div
              className="pointer-events-none absolute right-2 top-6 select-none font-mono text-[7rem] font-bold leading-none text-[#171411]/[0.06] sm:right-8 sm:text-[12rem] lg:text-[15rem]"
              aria-hidden="true"
            >
              03
            </div>

            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
              <Reveal>
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="sm:pb-5 lg:col-span-6">
                    <div className="relative">
                      <Link
                        href={`/sites/${apex.slug}`}
                        className="group block overflow-hidden rounded-xl border border-[#A88346]/65 bg-[#EAE4D9] p-2 shadow-[0_22px_50px_-28px_rgba(23,20,17,0.45)] sm:p-2.5"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                          <img
                            src={apex.image}
                            alt={apex.imageAlt}
                            className={`h-full w-full object-cover ${apex.imagePosition} transition-transform duration-500 group-hover:scale-[1.03]`}
                          />
                          <span className="absolute left-3 top-3 rounded-md bg-[#171411] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4F1EA]">
                            03 · Apex Stone
                          </span>
                        </div>
                      </Link>

                      {/* Floating Editorial Cream/Espresso Concierge Confirmation */}
                      <div className="mt-3 rounded-xl border border-[#A88346]/70 bg-[#FBF9F5] px-3.5 py-2.5 text-[#171411] shadow-[0_18px_38px_-18px_rgba(23,20,17,0.45)] sm:absolute sm:-bottom-5 sm:-right-4 sm:z-10 sm:mt-0 sm:min-w-[265px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#82622B]">
                            {apex.ticket.eyebrow}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#171411] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#F4F1EA]">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>{apex.ticket.badge}</span>
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-bold tracking-tight text-[#171411]">
                          {apex.ticket.headline} · {apex.ticket.meta}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0 lg:col-span-6">
                    <div className="inline-flex items-center gap-2 border-b border-[#A88346] pb-1">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#82622B]">
                        {apex.focus}
                      </span>
                    </div>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#171411] sm:text-5xl">
                      {apex.name}
                    </h2>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#4F473E] sm:text-base">
                      {apex.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-3 divide-x divide-[#CFC6B5] border-y border-[#A88346]/55 py-3.5">
                      {apex.stats.map((stat) => (
                        <div key={stat.label} className="px-2.5 first:pl-0 sm:px-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6254]">
                            {stat.label}
                          </p>
                          <p className="mt-0.5 truncate text-xs font-bold text-[#171411] sm:text-sm">
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-5 text-sm font-medium text-[#2F2923]">
                      {apex.ownerTakeaway}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={`/sites/${apex.slug}`}
                        className="inline-flex min-h-[52px] w-full items-center justify-between rounded-lg bg-[#171411] px-6 text-sm font-semibold text-[#F4F1EA] transition-colors hover:bg-[#2E2822] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411] sm:w-auto sm:min-w-[250px]"
                      >
                        <span>{apex.ctaLabel}</span>
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Chapter 04 — Stillness Athletic (Deep Pine Slate + Teal & Cedar) */}
          <section className="relative overflow-hidden border-b border-[#162C2B] bg-[#081212] text-[#E6F2F0]">
            <div
              className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#2DD4BF]/12 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-16 bottom-6 h-64 w-64 rounded-full bg-[#C68B59]/12 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-2 top-6 select-none font-mono text-[7rem] font-bold leading-none text-[#2DD4BF]/[0.07] sm:left-8 sm:text-[12rem] lg:text-[15rem]"
              aria-hidden="true"
            >
              04
            </div>

            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
              <Reveal>
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="order-1 sm:pb-5 lg:order-2 lg:col-span-6">
                    <div className="relative">
                      <Link
                        href={`/sites/${stillness.slug}`}
                        className="stillness-glow group block overflow-hidden rounded-2xl border border-[#2DD4BF]/30 bg-[#0D1A1A]"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={stillness.image}
                            alt={stillness.imageAlt}
                            className={`h-full w-full object-cover ${stillness.imagePosition} transition-transform duration-500 group-hover:scale-[1.03]`}
                          />
                          <span className="absolute left-3 top-3 rounded-full bg-[#2DD4BF] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#06201E]">
                            04 · Stillness Teal
                          </span>
                        </div>
                      </Link>

                      {/* Floating Dual-Thermal Circuit Pill Card */}
                      <div className="mt-3 flex items-center justify-between gap-2.5 rounded-full border border-[#2DD4BF]/45 bg-[#081515]/92 px-4 py-2.5 shadow-[0_18px_38px_-16px_rgba(45,212,191,0.35)] backdrop-blur-md sm:absolute sm:-bottom-5 sm:-right-4 sm:z-10 sm:mt-0 sm:min-w-[265px]">
                        <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
                          <span className="inline-flex items-center gap-1 text-[#E8BC93]">
                            <Flame
                              className="h-3.5 w-3.5 text-[#C68B59]"
                              aria-hidden="true"
                            />
                            <span>90°C</span>
                          </span>
                          <span className="text-[#4F6B68]" aria-hidden="true">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#5EEAD4]">
                            <Snowflake
                              className="h-3.5 w-3.5 text-[#2DD4BF]"
                              aria-hidden="true"
                            />
                            <span>4°C</span>
                          </span>
                        </div>
                        <span className="rounded-full bg-[#2DD4BF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#06201E]">
                          {stillness.ticket.meta}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2DD4BF]">
                      {stillness.focus}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E6F2F0] sm:text-5xl">
                      {stillness.name}
                    </h2>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#9BB3AF] sm:text-base">
                      {stillness.summary}
                    </p>

                    {/* Dual thermal pills */}
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#C68B59]/55 bg-[#1B1410] px-3.5 py-2 font-mono text-xs font-semibold text-[#E8BC93]">
                        <Flame className="h-3.5 w-3.5 text-[#C68B59]" aria-hidden="true" />
                        <span>90°C Sauna</span>
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/50 bg-[#0A2020] px-3.5 py-2 font-mono text-xs font-semibold text-[#5EEAD4]">
                        <Snowflake className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                        <span>4°C Plunge</span>
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {stillness.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-[#1E3635] bg-[#0D1B1B] px-2.5 py-3 sm:px-3.5"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8AA5A0]">
                            {stat.label}
                          </p>
                          <p className="mt-0.5 truncate text-xs font-bold text-[#E6F2F0] sm:text-sm">
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-5 text-sm font-medium text-[#CFE2DE]">
                      {stillness.ownerTakeaway}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={`/sites/${stillness.slug}`}
                        className="inline-flex min-h-[52px] w-full items-center justify-between rounded-full bg-[#2DD4BF] px-6 text-sm font-bold text-[#06201E] transition-colors hover:bg-[#5EEAD4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] sm:w-auto sm:min-w-[260px]"
                      >
                        <span>{stillness.ctaLabel}</span>
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </div>

        {/* 4. Interactive "Old Link vs New Gym Site" Before/After Switcher */}
        <BeforeAfterToggle />

        {/* 5. Horizontal Swipeable "What You Get" Deck */}
        <FeaturesDeck />

        {/* 6. Interactive January Revenue Calculator */}
        <JanuaryRoiCalculator />

        {/* 7. 7-Day Launch Sprint Roadmap */}
        <LaunchSprintRoadmap />

        {/* 8. Transparent Investment Packages */}
        <InvestmentTiers />

        {/* 9. Buyer FAQ Accordion */}
        <BuyerFaqAccordion />

        {/* 10. Contact / Book a Build */}
        <section
          id="contact"
          className="relative bg-[#0B0B0F] scroll-mt-14 sm:scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <Reveal>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                    Book a Build
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F1EC] sm:text-4xl">
                    Ready before the January rush hits?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#B5B9C3] sm:text-base">
                    Pick a vibe chip on the right or ask for a custom layout
                    around your gym floor, timetable, and membership plans.
                  </p>

                  <dl className="mt-7 divide-y divide-[#26262E] rounded-2xl border border-[#26262E] bg-[#121216] px-5 text-sm">
                    <div className="flex items-center justify-between py-3.5">
                      <dt className="text-[#B5B9C3]">Built for</dt>
                      <dd className="font-mono text-xs font-medium text-[#F2F1EC]">
                        Gyms &amp; Training Clubs
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3.5">
                      <dt className="text-[#B5B9C3]">Launch window</dt>
                      <dd className="font-mono text-xs font-medium text-[#F59E0B]">
                        7 to 14 days
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3.5">
                      <dt className="text-[#B5B9C3]">Pricing</dt>
                      <dd className="font-mono text-xs font-medium text-[#F2F1EC]">
                        Fixed project scope
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-7">
                  <PortfolioContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#26262B] bg-[#09090B] pb-24 md:pb-0">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-xs text-[#9CA0AA] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-[#F2F1EC]">
            <span
              className="inline-flex h-4 w-4 items-center justify-center bg-[#E05A2B]"
              aria-hidden="true"
            >
              <span className="h-1 w-1 bg-[#09090B]" />
            </span>
            <span className="font-bold">Forge Gym Web</span>
          </div>
          <p className="font-mono">
            Mobile-first websites built strictly for gyms and fitness clubs.
          </p>
        </div>
      </footer>

      {/* 6. Sticky Mobile Bottom Quick-Jump Dock */}
      <MobileBottomDock />
    </div>
  );
}
