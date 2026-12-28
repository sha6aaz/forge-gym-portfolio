"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#vibe", label: "Studio" },
  { href: "#websites", label: "Gyms" },
  { href: "#roi", label: "ROI" },
  { href: "#plans", label: "Plans" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Book" },
];

export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, scrollTop / docHeight));
      setProgress(next);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = 0;
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#26262B]/90 bg-[#09090B]/90 backdrop-blur-md">
      {/* Scroll progress bar */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#1A1A20]"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#F59E0B] via-[#DC2626] to-[#2DD4BF] transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-bold tracking-tight text-[#F2F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B]"
        >
          <span
            className="inline-flex h-5 w-5 items-center justify-center bg-[#E05A2B]"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 bg-[#09090B]" />
          </span>
          <span>Forge</span>
          <span className="hidden font-mono text-[10px] font-normal uppercase tracking-widest text-[#9CA0AA] sm:inline">
            Gym Web
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#B5B9C3] transition-colors hover:text-[#F2F1EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E05A2B]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#E05A2B] px-4 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#EB6B3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B]"
          >
            3 slots open
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#contact"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#2F2F37] bg-[#141418] px-3 font-mono text-[11px] font-medium text-[#F2F1EC]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="live-dot-ring absolute inline-flex h-full w-full rounded-full bg-[#F59E0B]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F59E0B]" />
            </span>
            <span>Book</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#26262B] bg-[#121215] text-[#F2F1EC] transition-colors hover:border-[#9CA0AA]"
          >
            {open ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#26262B] bg-[#121215]/98 px-4 py-2 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#26262B]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-sm font-medium text-[#F2F1EC] transition-colors hover:text-[#E05A2B]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[#9CA0AA]">
                  Jump
                </span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
