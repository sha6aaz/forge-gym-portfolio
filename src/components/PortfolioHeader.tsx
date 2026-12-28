"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#websites", label: "Websites" },
  { href: "#included", label: "What we build" },
  { href: "#contact", label: "Contact" },
];

export function PortfolioHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#26262B] bg-[#09090B]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F2F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B]"
        >
          <span
            className="inline-block h-2.5 w-2.5 bg-[#E05A2B]"
            aria-hidden="true"
          />
          <span>Forge</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#9CA0AA] transition-colors hover:text-[#F2F1EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E05A2B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center border border-[#26262B] text-[#F2F1EC] transition-colors hover:border-[#9CA0AA] md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#26262B] bg-[#121215] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#26262B]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#F2F1EC] transition-colors hover:text-[#E05A2B]"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
