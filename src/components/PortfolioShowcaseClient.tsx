"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Link from "next/link";
import { assetPath } from "@/lib/asset";
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  ChevronRight,
  Gauge,
  Home,
  IndianRupee,
  LayoutGrid,
  MessageSquare,
  MinusCircle,
  Monitor,
  Pause,
  Play,
  SlidersHorizontal,
  Smartphone,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  COMPARISON_ROWS,
  GYM_SITES,
  PORTFOLIO_FEATURES,
  type GymThemeKey,
  type PortfolioFeatureCard,
} from "@/data/gyms";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/* -------------------------------------------------------------------------- */
/* Scroll-Reveal Wrapper                                                       */
/* -------------------------------------------------------------------------- */

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero 4-Card Auto-Rotating / Tappable Preview Deck                           */
/* -------------------------------------------------------------------------- */

export function HeroDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GYM_SITES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const active = GYM_SITES[activeIndex];
  const nextOne = GYM_SITES[(activeIndex + 1) % GYM_SITES.length];
  const nextTwo = GYM_SITES[(activeIndex + 2) % GYM_SITES.length];

  const isLight = active.themeKey === "apex";
  const badgeTextColor =
    active.themeKey === "pulse"
      ? "#FFFFFF"
      : active.themeKey === "apex"
        ? "#F4F1EA"
        : "#09090B";
  const badgeBg =
    active.themeKey === "apex"
      ? "#171411"
      : active.themeKey === "pulse"
        ? "#DC2626"
        : active.accent;

  return (
    <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
      {/* Stacked background peek cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-3 bottom-12 left-4 hidden rounded-2xl border border-white/10 bg-[#141418] opacity-55 transition-all duration-500 sm:block"
        style={{
          transform: "rotate(2.2deg)",
          borderColor: `${nextTwo.accent}40`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-1 top-1.5 bottom-14 left-2 rounded-2xl border border-white/15 bg-[#16161C] opacity-75 transition-all duration-500"
        style={{
          transform: "rotate(1.1deg)",
          borderColor: `${nextOne.accent}55`,
        }}
      />

      {/* Active featured card */}
      <div
        key={active.slug}
        className="card-swap-enter relative overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          borderColor: isLight ? "#A88346" : `${active.accent}66`,
          backgroundColor: isLight ? "#F4F1EA" : "#111115",
        }}
      >
        <Link
          href={`/sites/${active.slug}`}
          className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#09090B] sm:aspect-[16/10]"
        >
          <img
            src={active.image}
            alt={active.imageAlt}
            className={`h-full w-full object-cover ${active.imagePosition} transition-transform duration-500 group-hover:scale-[1.03]`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-[#09090B]/25"
            aria-hidden="true"
          />

          {/* Top accent tags */}
          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider shadow-sm"
              style={{ backgroundColor: badgeBg, color: badgeTextColor }}
            >
              <span>{active.index}</span>
              <span>{active.accentLabel}</span>
            </span>

            <span className="rounded-full border border-white/20 bg-[#09090B]/75 px-2.5 py-1 font-mono text-[10px] font-medium text-[#F2F1EC] backdrop-blur-sm">
              {active.startingPrice}
            </span>
          </div>

          {/* Bottom title overlay inside photo */}
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#D4D6DC]">
                {active.city} · {active.focus}
              </p>
              <p className="truncate text-lg font-bold tracking-tight text-white sm:text-xl">
                {active.name}
              </p>
            </div>
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-md transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ backgroundColor: badgeBg, color: badgeTextColor }}
            >
              <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
          </div>
        </Link>

        {/* Deck info bar */}
        <div
          className="flex items-center justify-between gap-3 px-3.5 py-2.5"
          style={{
            color: isLight ? "#171411" : "#F2F1EC",
            borderTop: isLight ? "1px solid #DDD6C9" : "1px solid #26262E",
          }}
        >
          <p
            className="truncate text-xs font-medium"
            style={{ color: isLight ? "#4F473E" : "#C9CCD4" }}
          >
            {active.signatureFeature}
          </p>
          <Link
            href={`/sites/${active.slug}`}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold underline-offset-4 hover:underline"
            style={{
              color:
                active.themeKey === "apex"
                  ? "#82622B"
                  : active.themeKey === "pulse"
                    ? "#F87171"
                    : active.accent,
            }}
          >
            <span>Open</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 4-card tappable selector & progress bar strip */}
      <div className="mt-3 flex items-center gap-2">
        <div
          className="grid flex-1 grid-cols-4 gap-1.5"
          role="tablist"
          aria-label="Preview gym themes"
        >
          {GYM_SITES.map((site, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={site.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveIndex(idx);
                  setPaused(true);
                }}
                className={`group flex min-h-[44px] flex-col justify-between overflow-hidden rounded-xl border p-2 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] ${
                  isSelected
                    ? "border-[#F2F1EC]/60 bg-[#1A1A22]"
                    : "border-[#26262E] bg-[#101014] hover:border-[#4A4B56]"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: site.accent }}
                    aria-hidden="true"
                  />
                  <span
                    className={`truncate font-mono text-[10px] font-semibold ${
                      isSelected ? "text-[#F2F1EC]" : "text-[#9CA0AA]"
                    }`}
                  >
                    {site.shortName}
                  </span>
                </div>
                <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                  {isSelected ? (
                    <div
                      key={`${site.slug}-${paused ? "paused" : "auto"}`}
                      className={`h-full w-full rounded-full ${
                        paused || reducedMotion ? "" : "deck-progress-fill"
                      }`}
                      style={{
                        backgroundColor:
                          site.themeKey === "pulse" ? "#EF4444" : site.accent,
                      }}
                    />
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Auto-play previews" : "Pause previews"}
          className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#26262E] bg-[#101014] text-[#B5B9C3] transition-colors hover:border-[#52525E] hover:text-[#F2F1EC]"
        >
          {paused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Interactive "Tap the Vibe" Sticky Theme Switcher Stage                      */
/* -------------------------------------------------------------------------- */

const THEME_STYLES: Record<
  GymThemeKey,
  {
    wrapper: string;
    radius: string;
    chipActive: string;
    eyebrow: string;
    heading: string;
    body: string;
    metaBg: string;
    metaBorder: string;
    metaText: string;
    cta: string;
    bulletDot: string;
    phoneFrame: string;
    phoneBar: string;
  }
> = {
  iron: {
    wrapper: "bg-[#0A0A0A] border-2 border-[#F59E0B] iron-shadow",
    radius: "rounded-none",
    chipActive:
      "bg-[#F59E0B] text-[#0A0A0A] border-[#F59E0B] rounded-none font-bold",
    eyebrow: "text-[#F59E0B]",
    heading: "text-[#F5F5F4]",
    body: "text-[#D4D4D8]",
    metaBg: "bg-[#141414]",
    metaBorder: "border-[#2F2F2F]",
    metaText: "text-[#F5F5F4]",
    cta: "bg-[#F59E0B] text-[#0A0A0A] hover:bg-[#FBBF24] rounded-none font-bold uppercase tracking-wider",
    bulletDot: "bg-[#F59E0B] rounded-none",
    phoneFrame: "bg-[#0F0F0F] border-2 border-[#F59E0B]/70 rounded-none",
    phoneBar: "bg-[#F59E0B] text-[#0A0A0A]",
  },
  pulse: {
    wrapper: "bg-[#05070B] border border-[#EF4444]/45 pulse-glow",
    radius: "rounded-2xl",
    chipActive:
      "bg-[#DC2626] text-white border-[#DC2626] rounded-full font-bold",
    eyebrow: "text-[#F87171]",
    heading: "text-white",
    body: "text-[#CBD5E1]",
    metaBg: "bg-[#0F131D]",
    metaBorder: "border-[#EF4444]/30",
    metaText: "text-white",
    cta: "bg-[#DC2626] text-white hover:bg-[#B91C1C] rounded-full font-bold",
    bulletDot: "bg-[#EF4444] rounded-full",
    phoneFrame: "bg-[#0B0F18] border border-[#EF4444]/50 rounded-[26px]",
    phoneBar: "bg-[#DC2626] text-white",
  },
  apex: {
    wrapper: "bg-[#F4F1EA] border border-[#A88346]/60 shadow-2xl",
    radius: "rounded-xl",
    chipActive:
      "bg-[#F4F1EA] text-[#171411] border-[#A88346] rounded-lg font-bold",
    eyebrow: "text-[#82622B]",
    heading: "text-[#171411]",
    body: "text-[#4F473E]",
    metaBg: "bg-[#EAE4D9]",
    metaBorder: "border-[#A88346]/35",
    metaText: "text-[#171411]",
    cta: "bg-[#171411] text-[#F4F1EA] hover:bg-[#2B2520] rounded-lg font-semibold",
    bulletDot: "bg-[#A88346] rounded-full",
    phoneFrame: "bg-[#FAF8F4] border border-[#A88346]/55 rounded-[22px]",
    phoneBar: "bg-[#171411] text-[#F4F1EA]",
  },
  stillness: {
    wrapper: "bg-[#081212] border border-[#2DD4BF]/35 stillness-glow",
    radius: "rounded-2xl",
    chipActive:
      "bg-[#2DD4BF] text-[#06201E] border-[#2DD4BF] rounded-full font-bold",
    eyebrow: "text-[#2DD4BF]",
    heading: "text-[#E6F2F0]",
    body: "text-[#9BB3AF]",
    metaBg: "bg-[#0E1D1D]",
    metaBorder: "border-[#2DD4BF]/25",
    metaText: "text-[#E6F2F0]",
    cta: "bg-[#2DD4BF] text-[#06201E] hover:bg-[#5EEAD4] rounded-full font-bold",
    bulletDot: "bg-[#C68B59] rounded-full",
    phoneFrame: "bg-[#0B1818] border border-[#2DD4BF]/45 rounded-[26px]",
    phoneBar: "bg-[#2DD4BF] text-[#06201E]",
  },
};

export function ThemeSwitcherStage() {
  const [selectedSlug, setSelectedSlug] = useState(GYM_SITES[0].slug);
  const [deviceView, setDeviceView] = useState<"mobile" | "desktop">("mobile");
  const site =
    GYM_SITES.find((item) => item.slug === selectedSlug) ?? GYM_SITES[0];
  const style = THEME_STYLES[site.themeKey];
  const isLight = site.themeKey === "apex";
  const isIron = site.themeKey === "iron";
  const isDesktop = deviceView === "desktop";

  return (
    <section
      id="vibe"
      className="relative border-b border-[#26262B] bg-[#0B0B0E] scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-4 sm:px-6 sm:pt-20 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F59E0B]">
              Studio Inspector
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-[-0.03em] text-[#F2F1EC] sm:text-4xl">
              Tap the vibe. Inspect the system live.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#B5B9C3]">
            Toggle between Mobile 390px and Desktop Browser to inspect real
            design tokens, framing, and mood.
          </p>
        </div>
      </div>

      {/* Sticky horizontal pill switcher + live viewport toggle */}
      <div className="sticky top-14 z-30 border-y border-[#22222A] bg-[#09090B]/92 backdrop-blur-md sm:top-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Gym style switcher"
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-3"
          >
            {GYM_SITES.map((item) => {
              const active = item.slug === site.slug;
              const itemTheme = THEME_STYLES[item.themeKey];
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSlug(item.slug)}
                  className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap border px-4 text-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] sm:text-sm ${
                    active
                      ? itemTheme.chipActive
                      : "rounded-full border-[#2C2C36] bg-[#131318] font-medium text-[#B5B9C3] hover:border-[#52525E] hover:text-[#F2F1EC]"
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-80">
                    {item.index}
                  </span>
                  <span>{item.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop sticky viewport toggle */}
          <div
            role="group"
            aria-label="Preview viewport frame"
            className="hidden shrink-0 items-center rounded-full border border-[#2C2C36] bg-[#131318] p-1 md:inline-flex"
          >
            <button
              type="button"
              onClick={() => setDeviceView("mobile")}
              aria-pressed={!isDesktop}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-semibold transition-colors ${
                !isDesktop
                  ? "bg-[#F2F1EC] text-[#09090B]"
                  : "text-[#B5B9C3] hover:text-[#F2F1EC]"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>390px</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceView("desktop")}
              aria-pressed={isDesktop}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-semibold transition-colors ${
                isDesktop
                  ? "bg-[#F2F1EC] text-[#09090B]"
                  : "text-[#B5B9C3] hover:text-[#F2F1EC]"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live transformed Studio Inspector card */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div
          key={site.slug}
          className={`card-swap-enter overflow-hidden transition-colors duration-300 ${style.wrapper} ${style.radius}`}
        >
          {/* Distinct top signature bar per theme */}
          {site.themeKey === "iron" && (
            <div className="hazard-strip h-2.5 w-full" aria-hidden="true" />
          )}
          {site.themeKey === "apex" && (
            <div
              className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#A88346] to-transparent"
              aria-hidden="true"
            />
          )}
          {site.themeKey === "stillness" && (
            <div
              className="h-1.5 w-full bg-gradient-to-r from-[#C68B59] via-[#2DD4BF] to-[#081212]"
              aria-hidden="true"
            />
          )}
          {site.themeKey === "pulse" && (
            <div
              className="flex items-center justify-between bg-[#140A0D] px-4 py-2 font-mono text-[11px] font-medium text-[#FCA5A5] sm:px-8"
              aria-hidden="true"
            >
              <span>LIVE CLASS LOAD · 6:30 PM BOXING</span>
              <span>3 / 18 SPOTS LEFT</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
            {/* Left content & Design Token Swatches column */}
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`font-mono text-xs font-semibold uppercase tracking-widest ${style.eyebrow}`}
                >
                  {site.index} · {site.accentLabel}
                </span>
                <span
                  className={`border px-2.5 py-0.5 font-mono text-[11px] ${style.metaBg} ${style.metaBorder} ${style.metaText} ${
                    isIron ? "rounded-none" : "rounded-full"
                  }`}
                >
                  {site.city}
                </span>
              </div>

              <h3
                className={`mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05] ${style.heading}`}
              >
                {site.name}
              </h3>
              <p className={`mt-1.5 text-sm font-medium ${style.eyebrow}`}>
                {site.focus}
              </p>
              <p
                className={`mt-3 max-w-xl text-sm leading-relaxed sm:text-base ${style.body}`}
              >
                {site.summary}
              </p>

              {/* Real Design Token Inspector Swatches */}
              <div
                className={`mt-6 border p-3.5 sm:p-4 ${style.metaBg} ${style.metaBorder} ${
                  isIron ? "rounded-none" : "rounded-xl"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${style.eyebrow}`}
                  >
                    <SlidersHorizontal
                      className="h-3 w-3"
                      aria-hidden="true"
                    />
                    <span>Design Tokens</span>
                  </span>
                  <span className={`font-mono text-[10px] ${style.body}`}>
                    {site.tokens.mood}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div
                    className={`border px-2.5 py-2 ${style.metaBorder} ${
                      isIron ? "rounded-none" : "rounded-lg"
                    }`}
                    style={{
                      backgroundColor: isLight ? "#F4F1EA" : "#09090B",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-4 w-4 shrink-0 border ${
                          isLight ? "border-[#171411]/30" : "border-white/25"
                        }`}
                        style={{
                          backgroundColor: site.tokens.bgHex,
                          borderRadius: isIron ? "0px" : "9999px",
                        }}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-mono text-[9px] uppercase ${style.body}`}
                      >
                        BG
                      </span>
                    </div>
                    <p
                      className={`mt-1 font-mono text-[11px] font-semibold ${style.metaText}`}
                    >
                      {site.tokens.bgHex}
                    </p>
                  </div>

                  <div
                    className={`border px-2.5 py-2 ${style.metaBorder} ${
                      isIron ? "rounded-none" : "rounded-lg"
                    }`}
                    style={{
                      backgroundColor: isLight ? "#F4F1EA" : "#09090B",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-4 w-4 shrink-0 border border-black/15"
                        style={{
                          backgroundColor: site.tokens.accentHex,
                          borderRadius: isIron ? "0px" : "9999px",
                        }}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-mono text-[9px] uppercase ${style.body}`}
                      >
                        Accent
                      </span>
                    </div>
                    <p
                      className={`mt-1 font-mono text-[11px] font-semibold ${style.metaText}`}
                    >
                      {site.tokens.accentHex}
                    </p>
                  </div>

                  <div
                    className={`border px-2.5 py-2 ${style.metaBorder} ${
                      isIron ? "rounded-none" : "rounded-lg"
                    }`}
                    style={{
                      backgroundColor: isLight ? "#F4F1EA" : "#09090B",
                    }}
                  >
                    <span
                      className={`font-mono text-[9px] uppercase ${style.body}`}
                    >
                      Radius
                    </span>
                    <p
                      className={`mt-1 truncate font-mono text-[11px] font-semibold ${style.metaText}`}
                    >
                      {site.tokens.radiusLabel}
                    </p>
                  </div>

                  <div
                    className={`border px-2.5 py-2 ${style.metaBorder} ${
                      isIron ? "rounded-none" : "rounded-lg"
                    }`}
                    style={{
                      backgroundColor: isLight ? "#F4F1EA" : "#09090B",
                    }}
                  >
                    <span
                      className={`font-mono text-[9px] uppercase ${style.body}`}
                    >
                      Mood
                    </span>
                    <p
                      className={`mt-1 truncate font-mono text-[11px] font-semibold ${style.metaText}`}
                    >
                      {site.tokens.mood}
                    </p>
                  </div>
                </div>
              </div>

              {/* Price + CTA row */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <Link
                  href={`/sites/${site.slug}`}
                  className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 px-7 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] ${style.cta}`}
                >
                  <span>{site.ctaLabel}</span>
                  <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
                <div>
                  <p
                    className={`font-mono text-[11px] uppercase tracking-wider ${style.body}`}
                  >
                    Sample Pricing
                  </p>
                  <p className={`text-lg font-bold ${style.heading}`}>
                    {site.startingPrice}
                  </p>
                </div>
              </div>
            </div>

            {/* Right interactive frame preview column */}
            <div className="flex flex-col items-center lg:col-span-6 lg:items-end">
              {/* Frame Switcher Control (always visible on mobile & inside inspector) */}
              <div
                role="tablist"
                aria-label="Switch between mobile and desktop preview"
                className={`mb-4 inline-flex w-full max-w-[300px] border p-1 md:max-w-[290px] ${style.metaBg} ${style.metaBorder} ${
                  isIron ? "rounded-none" : "rounded-full"
                }`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isDesktop}
                  onClick={() => setDeviceView("mobile")}
                  className={`flex min-h-[38px] flex-1 items-center justify-center gap-1.5 px-3 font-mono text-[11px] font-semibold transition-all ${
                    isIron ? "rounded-none" : "rounded-full"
                  } ${
                    !isDesktop
                      ? style.phoneBar
                      : `${style.body} hover:opacity-100`
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mobile 390px</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isDesktop}
                  onClick={() => setDeviceView("desktop")}
                  className={`flex min-h-[38px] flex-1 items-center justify-center gap-1.5 px-3 font-mono text-[11px] font-semibold transition-all ${
                    isIron ? "rounded-none" : "rounded-full"
                  } ${
                    isDesktop
                      ? style.phoneBar
                      : `${style.body} hover:opacity-100`
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
              </div>

              {!isDesktop ? (
                /* Mobile 390px Phone Shell */
                <div
                  key={`${site.slug}-mobile`}
                  className={`card-swap-enter relative w-full max-w-[274px] overflow-hidden p-2 shadow-2xl ${style.phoneFrame}`}
                >
                  {/* Phone notch */}
                  <div
                    className="mx-auto mb-2 flex h-4 w-20 items-center justify-center rounded-full bg-black/50"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                  </div>

                  {/* Inner phone screen */}
                  <div
                    className={`overflow-hidden ${
                      isIron ? "rounded-none" : "rounded-[18px]"
                    }`}
                    style={{
                      backgroundColor: isLight ? "#FAF8F4" : "#0A0A0C",
                    }}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={site.image}
                        alt={site.imageAlt}
                        className={`h-full w-full object-cover ${site.imagePosition}`}
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute left-2.5 top-2.5 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${style.phoneBar} ${
                          isIron ? "rounded-none" : "rounded-full"
                        }`}
                      >
                        {site.previewBadge}
                      </span>
                    </div>

                    <div className="p-3.5">
                      <p
                        className={`text-sm font-bold leading-snug ${style.heading}`}
                      >
                        {site.previewHeadline}
                      </p>
                      <p className={`mt-1 text-[11px] ${style.body}`}>
                        {site.city} · {site.startingPrice}
                      </p>

                      {site.themeKey === "pulse" && (
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                          <div className="h-full w-[83%] rounded-full bg-[#EF4444]" />
                        </div>
                      )}

                      <div
                        className={`mt-3 flex min-h-[36px] items-center justify-center px-3 text-[11px] font-bold ${style.phoneBar} ${
                          isIron ? "rounded-none" : "rounded-full"
                        }`}
                      >
                        {site.previewAction}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Wide Desktop Browser Shell */
                <div
                  key={`${site.slug}-desktop`}
                  className={`card-swap-enter w-full overflow-hidden border shadow-2xl ${style.metaBorder} ${
                    isIron ? "rounded-none" : "rounded-xl"
                  }`}
                  style={{
                    backgroundColor: isLight ? "#FAF8F4" : "#0A0A0C",
                  }}
                >
                  {/* Browser chrome bar */}
                  <div
                    className={`flex items-center justify-between gap-2 border-b px-3 py-2 ${style.metaBorder}`}
                    style={{
                      backgroundColor: isLight ? "#EAE4D9" : "#121218",
                    }}
                  >
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#2DD4BF]/80" />
                    </div>
                    <div
                      className={`min-w-0 flex-1 truncate px-2.5 py-1 text-center font-mono text-[10px] ${style.body} ${
                        isIron ? "rounded-none" : "rounded-md"
                      }`}
                      style={{
                        backgroundColor: isLight ? "#F4F1EA" : "#09090D",
                      }}
                    >
                      https://{site.tokens.displayUrl}
                    </div>
                    <span
                      className={`hidden font-mono text-[9px] uppercase sm:inline ${style.eyebrow}`}
                    >
                      1440px
                    </span>
                  </div>

                  {/* Mock Desktop Site Header */}
                  <div
                    className={`flex items-center justify-between border-b px-4 py-2.5 ${style.metaBorder}`}
                  >
                    <span
                      className={`text-xs font-bold tracking-tight ${style.heading}`}
                    >
                      {site.name}
                    </span>
                    <div
                      className={`hidden items-center gap-3 font-mono text-[9px] uppercase sm:flex ${style.body}`}
                    >
                      <span>Floor</span>
                      <span>Pricing</span>
                      <span>Schedule</span>
                    </div>
                    <span
                      className={`px-2.5 py-1 font-mono text-[9px] font-bold ${style.phoneBar} ${
                        isIron ? "rounded-none" : "rounded-full"
                      }`}
                    >
                      {site.startingPrice}
                    </span>
                  </div>

                  {/* Mock Desktop Split Hero */}
                  <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-12 sm:items-center sm:p-5">
                    <div className="sm:col-span-6">
                      <span
                        className={`inline-block font-mono text-[9px] font-bold uppercase tracking-widest ${style.eyebrow}`}
                      >
                        {site.previewBadge}
                      </span>
                      <p
                        className={`mt-1.5 text-lg font-bold leading-tight tracking-tight sm:text-xl ${style.heading}`}
                      >
                        {site.previewHeadline}
                      </p>
                      <p className={`mt-1.5 text-[11px] leading-relaxed ${style.body}`}>
                        {site.signatureFeature} · {site.city}
                      </p>
                      <div
                        className={`mt-3.5 inline-flex min-h-[32px] items-center justify-center px-4 text-[10px] font-bold ${style.phoneBar} ${
                          isIron ? "rounded-none" : "rounded-full"
                        }`}
                      >
                        {site.previewAction}
                      </div>
                    </div>

                    <div className="sm:col-span-6">
                      <div
                        className={`overflow-hidden border ${style.metaBorder} ${
                          isIron ? "rounded-none" : "rounded-lg"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={site.image}
                            alt={site.imageAlt}
                            className={`h-full w-full object-cover ${site.imagePosition}`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom desktop feature strip */}
                  <div
                    className={`grid grid-cols-3 divide-x border-t ${style.metaBorder}`}
                    style={{
                      backgroundColor: isLight ? "#EFEAE0" : "#0D0D12",
                    }}
                  >
                    {site.highlights.map((item) => (
                      <div
                        key={item}
                        className={`truncate px-2.5 py-2 text-center font-mono text-[9px] ${style.metaBorder} ${style.metaText}`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Interactive "Typical Bio Link vs Forge Gym Site" Toggle                     */
/* -------------------------------------------------------------------------- */

export function BeforeAfterToggle() {
  const [mode, setMode] = useState<"after" | "before">("after");
  const isAfter = mode === "after";

  return (
    <section
      id="why"
      className="border-b border-[#26262B] bg-[#0B0B0F] scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                Why It Converts
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F1EC] sm:text-4xl">
                Stop losing January walk-ins to dead links.
              </h2>
            </div>

            {/* 2-pill toggle */}
            <div
              role="tablist"
              aria-label="Compare typical bio link with Forge gym site"
              className="inline-flex w-full rounded-full border border-[#2C2C36] bg-[#131318] p-1 sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isAfter}
                onClick={() => setMode("before")}
                className={`min-h-[42px] flex-1 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-all sm:flex-none sm:text-sm ${
                  !isAfter
                    ? "bg-[#272730] text-[#F2F1EC] shadow-sm"
                    : "text-[#9CA0AA] hover:text-[#F2F1EC]"
                }`}
              >
                Typical Bio Link
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isAfter}
                onClick={() => setMode("after")}
                className={`min-h-[42px] flex-1 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-all sm:flex-none sm:text-sm ${
                  isAfter
                    ? "bg-[#E05A2B] text-[#09090B] shadow-sm"
                    : "text-[#9CA0AA] hover:text-[#F2F1EC]"
                }`}
              >
                Forge Gym Site
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Interactive visual card */}
          <div className="lg:col-span-5">
            {isAfter ? (
              <div
                key="after-card"
                className="card-swap-enter flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#F59E0B]/50 bg-[#121216] p-5 shadow-xl sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#09090B]">
                      <Zap className="h-3 w-3" aria-hidden="true" />
                      Ready to convert
                    </span>
                    <span className="font-mono text-[11px] text-[#B5B9C3]">
                      0.8s mobile load
                    </span>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-xl border border-[#2C2C34] bg-[#0A0A0C]">
                    <div className="relative h-32 w-full overflow-hidden">
                      <img
                        src={assetPath("/images/pulse-conditioning.jpg")}
                        alt="Clear gym floor photography inside mobile site preview"
                        className="h-full w-full object-cover object-[38%_20%]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute bottom-2 left-3 rounded-full bg-[#DC2626] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                        3 spots left · 6:30 PM
                      </span>
                    </div>
                    <div className="space-y-2 p-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#F2F1EC]">
                          Trial Class
                        </span>
                        <span className="font-mono font-bold text-[#F59E0B]">
                          ₹299
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#F2F1EC]">
                          Monthly Unlimited
                        </span>
                        <span className="font-mono font-bold text-[#F2F1EC]">
                          ₹4,500
                        </span>
                      </div>
                      <div className="mt-2 flex min-h-[38px] items-center justify-center rounded-lg bg-[#F59E0B] text-xs font-bold text-[#09090B]">
                        Reserve Trial Spot
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#B5B9C3]">
                  Visitors see your floor, exact prices, and open times in one
                  thumb scroll — then book right there.
                </p>
              </div>
            ) : (
              <div
                key="before-card"
                className="card-swap-enter flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#3B3B45] bg-[#141418] p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B3B45] bg-[#1C1C22] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#B5B9C3]">
                      <MinusCircle className="h-3 w-3" aria-hidden="true" />
                      Typical Bio Link
                    </span>
                    <span className="font-mono text-[11px] text-[#9CA0AA]">
                      High drop-off
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 rounded-xl border border-[#2C2C34] bg-[#0D0D10] p-4">
                    <div className="mx-auto h-10 w-10 rounded-full bg-[#24242C]" />
                    <div className="mx-auto h-2.5 w-28 rounded bg-[#2C2C34]" />
                    <div className="mt-3 flex min-h-[38px] items-center justify-between rounded-lg border border-[#2A2A32] bg-[#17171C] px-3 text-xs text-[#9CA0AA]">
                      <span>DM us for pricing</span>
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="flex min-h-[38px] items-center justify-between rounded-lg border border-[#2A2A32] bg-[#17171C] px-3 text-xs text-[#9CA0AA]">
                      <span>Timetable_FINAL_v3.pdf</span>
                      <span className="font-mono text-[10px]">4.2 MB</span>
                    </div>
                    <div className="flex min-h-[38px] items-center justify-between rounded-lg border border-[#2A2A32] bg-[#17171C] px-3 text-xs text-[#9CA0AA]">
                      <span>Old Google Form</span>
                      <span className="font-mono text-[10px]">No reply</span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#9CA0AA]">
                  When prices are hidden and timetables are blurry PDFs, most
                  people tap back and check the next gym on Maps.
                </p>
              </div>
            )}
          </div>

          {/* Scannable comparison rows */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-7">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.label}
                className={`rounded-2xl border p-4 transition-colors sm:p-5 ${
                  isAfter
                    ? "border-[#2D2D38] bg-[#121217]"
                    : "border-[#24242B] bg-[#0F0F13]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#9CA0AA]">
                      {row.label}
                    </p>
                    <p
                      className={`mt-1 text-base font-semibold sm:text-lg ${
                        isAfter ? "text-[#F2F1EC]" : "text-[#B5B9C3]"
                      }`}
                    >
                      {isAfter ? row.newWay : row.oldWay}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      isAfter
                        ? "bg-[#E05A2B]/20 text-[#F59E0B]"
                        : "bg-[#22222A] text-[#9CA0AA]"
                    }`}
                    aria-hidden="true"
                  >
                    {isAfter ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <MinusCircle className="h-4 w-4" />
                    )}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] text-[#9CA0AA]">
                  {isAfter ? `Replaces: ${row.oldWay}` : `Upgrade: ${row.newWay}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Horizontal Swipeable "What You Get" Deck                                    */
/* -------------------------------------------------------------------------- */

function FeatureMiniGraphic({ featureKey }: { featureKey: PortfolioFeatureCard["key"] }) {
  if (featureKey === "booking") {
    return (
      <div className="flex h-24 flex-col justify-center gap-1.5 rounded-xl border border-[#2A2A32] bg-[#0B0B0F] p-3">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#B5B9C3]">
          <span>DAY PASS</span>
          <span className="text-[#F59E0B]">₹600</span>
        </div>
        <div className="flex gap-1.5">
          <span className="flex-1 rounded-md border border-[#F59E0B]/60 bg-[#F59E0B]/15 py-1 text-center font-mono text-[9px] font-semibold text-[#F59E0B]">
            Today 6 PM
          </span>
          <span className="flex-1 rounded-md border border-[#2A2A32] bg-[#16161C] py-1 text-center font-mono text-[9px] text-[#9CA0AA]">
            Tomorrow
          </span>
        </div>
        <div className="h-5 rounded-md bg-[#F59E0B] text-center font-mono text-[9px] font-bold leading-5 text-[#09090B]">
          Confirm Pass
        </div>
      </div>
    );
  }

  if (featureKey === "timetable") {
    return (
      <div className="flex h-24 flex-col justify-center gap-1.5 rounded-xl border border-[#2A2A32] bg-[#0B0B0F] p-3">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-[#F2F1EC]">6:30 PM Boxing</span>
          <span className="rounded-full bg-[#DC2626] px-2 py-0.5 text-[9px] font-bold text-white">
            3 left
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[82%] rounded-full bg-[#EF4444]" />
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA0AA]">
          <span>8:00 PM HIIT Turf</span>
          <span className="text-[#F2F1EC]">9 left</span>
        </div>
      </div>
    );
  }

  if (featureKey === "pricing") {
    return (
      <div className="flex h-24 flex-col justify-center gap-2 rounded-xl border border-[#2A2A32] bg-[#0B0B0F] p-3">
        <div className="flex items-center gap-1 self-start rounded-full border border-[#2F2F38] bg-[#15151B] p-0.5 font-mono text-[9px]">
          <span className="rounded-full bg-[#F4F1EA] px-2 py-0.5 font-bold text-[#171411]">
            Monthly
          </span>
          <span className="px-2 py-0.5 text-[#9CA0AA]">Annual</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-lg font-bold text-[#F2F1EC]">₹4,500</span>
          <span className="font-mono text-[9px] text-[#A88346]">
            Clear GST info
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-24 flex-col justify-center gap-2 rounded-xl border border-[#2A2A32] bg-[#0B0B0F] p-3">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-[#B5B9C3]">Mobile Speed</span>
        <span className="font-bold text-[#2DD4BF]">Fast</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 font-mono text-[9px]">
        <span className="rounded-md bg-[#2DD4BF]/15 py-1 text-center font-semibold text-[#5EEAD4]">
          360px
        </span>
        <span className="rounded-md bg-[#2DD4BF]/15 py-1 text-center font-semibold text-[#5EEAD4]">
          Static
        </span>
        <span className="rounded-md bg-[#2DD4BF]/15 py-1 text-center font-semibold text-[#5EEAD4]">
          Clean
        </span>
      </div>
    </div>
  );
}

const FEATURE_ICONS = {
  booking: Smartphone,
  timetable: CalendarClock,
  pricing: IndianRupee,
  speed: Gauge,
};

export function FeaturesDeck() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const cardWidth = el.firstElementChild?.clientWidth ?? 1;
      const idx = Math.round(el.scrollLeft / (cardWidth + 16));
      setActiveDot(Math.max(0, Math.min(PORTFOLIO_FEATURES.length - 1, idx)));
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const jumpTo = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
    setActiveDot(index);
  };

  return (
    <section
      id="included"
      className="border-b border-[#26262B] bg-[#09090B] scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
                What You Get
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F1EC] sm:text-4xl">
                Everything a gym needs on a phone.
              </h2>
            </div>
            <p className="font-mono text-xs text-[#9CA0AA] md:hidden">
              Swipe cards sideways
            </p>
          </div>
        </Reveal>

        {/* Horizontal snap deck on mobile, crisp 2x2 / 4-col grid on md+ */}
        <div
          ref={scrollerRef}
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4"
        >
          {PORTFOLIO_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.key];
            return (
              <article
                key={feature.index}
                className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col rounded-2xl border border-[#26262E] bg-[#121216] p-5 transition-colors hover:border-[#42424F] md:w-auto md:max-w-none"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2F2F38] bg-[#191920] text-[#E05A2B]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#2C2C34] bg-[#17171C] px-2.5 py-0.5 font-mono text-[10px] text-[#B5B9C3]">
                    {feature.tag}
                  </span>
                </div>

                <div className="mt-4">
                  <FeatureMiniGraphic featureKey={feature.key} />
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[10px] text-[#E05A2B]">
                    {feature.index}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold tracking-tight text-[#F2F1EC]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B5B9C3]">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile dot indicators */}
        <div
          className="mt-4 flex items-center justify-center gap-2 md:hidden"
          aria-label="Feature card indicator"
        >
          {PORTFOLIO_FEATURES.map((feature, index) => (
            <button
              key={feature.index}
              type="button"
              onClick={() => jumpTo(index)}
              aria-label={`View ${feature.title}`}
              className={`h-2 rounded-full transition-all ${
                activeDot === index
                  ? "w-7 bg-[#E05A2B]"
                  : "w-2 bg-[#34343E] hover:bg-[#52525E]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sticky Mobile Bottom Quick-Jump Dock (md:hidden)                            */
/* -------------------------------------------------------------------------- */

const DOCK_ITEMS = [
  { id: "hero", label: "Hero", icon: Home },
  { id: "vibe", label: "Studio", icon: SlidersHorizontal },
  { id: "roi", label: "ROI", icon: TrendingUp },
  { id: "plans", label: "Plans", icon: LayoutGrid },
  { id: "contact", label: "Book", icon: MessageSquare },
];

export function MobileBottomDock() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = DOCK_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    for (const section of sections) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[calc(env(safe-area-inset-bottom)+12px)] md:hidden"
      aria-label="Quick navigation"
    >
      <nav className="pointer-events-auto flex w-full max-w-[356px] items-center justify-between gap-1 rounded-full border border-[#32323D] bg-[#101015]/92 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-lg">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              className={`flex min-h-[44px] min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1.5 text-[10px] font-semibold transition-all ${
                active
                  ? "bg-[#E05A2B] text-[#09090B]"
                  : "text-[#B5B9C3] hover:text-[#F2F1EC]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
