import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PortfolioContactForm } from "@/components/PortfolioContactForm";
import { GYM_SITES, PORTFOLIO_FEATURES } from "@/data/gyms";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090B] text-[#F2F1EC]">
      <PortfolioHeader />

      <main>
        {/* Hero */}
        <section className="border-b border-[#26262B]">
          <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Forge Gym Web · January Season Edition
                </p>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-tight text-[#F2F1EC] sm:text-5xl lg:text-6xl">
                  January fills the gyms that look ready before New Year&apos;s Day.
                </h1>
              </div>

              <div className="lg:col-span-4">
                <p className="text-base leading-relaxed text-[#9CA0AA]">
                  Most gym owners lose January sign-ups to slow replies, buried pricing,
                  and dead Instagram links. Here are four dark, straight-talking gym
                  websites built to turn clicks into paid memberships and trial walk-ins.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#websites"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#E05A2B] px-6 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#EB6B3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B]"
                  >
                    See all 4 gyms
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[48px] items-center justify-center border border-[#26262B] bg-[#121215] px-6 text-sm font-medium text-[#F2F1EC] transition-colors hover:border-[#9CA0AA] hover:bg-[#18181C]"
                  >
                    Book January slot
                  </a>
                </div>
              </div>
            </div>

            {/* Hero frame */}
            <div className="mt-10 border border-[#26262B] bg-[#121215] sm:mt-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121215] sm:aspect-[21/9]">
                <img
                  src="/images/iron-district.jpg"
                  alt="Dark barbell strength training floor with steel power racks"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 divide-y divide-[#26262B] border-t border-[#26262B] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-5 py-4 sm:px-6">
                  <p className="font-mono text-sm font-medium text-[#F2F1EC]">
                    4 Complete Gym Sites
                  </p>
                  <p className="mt-0.5 text-xs text-[#9CA0AA]">
                    Strength, HIIT boxing, private coaching, and recovery
                  </p>
                </div>
                <div className="px-5 py-4 sm:px-6">
                  <p className="font-mono text-sm font-medium text-[#F2F1EC]">
                    Ready for the Rush
                  </p>
                  <p className="mt-0.5 text-xs text-[#9CA0AA]">
                    Clear prices, instant timetables, and one-tap trial forms
                  </p>
                </div>
                <div className="px-5 py-4 sm:px-6">
                  <p className="font-mono text-sm font-medium text-[#F2F1EC]">
                    7-Day Launch Window
                  </p>
                  <p className="mt-0.5 text-xs text-[#9CA0AA]">
                    Built fast for phones before January enquiries peak
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Gym Websites Grid */}
        <section id="websites" className="border-b border-[#26262B] scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col gap-4 border-b border-[#26262B] pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#9CA0AA]">
                  Selected Websites
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F2F1EC] sm:text-4xl">
                  Four gyms, four distinct sites.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#9CA0AA]">
                Every concept has its own palette, page layout, pricing table,
                and working booking or timetable controls.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {GYM_SITES.map((site) => (
                <article
                  key={site.slug}
                  className="group flex flex-col border border-[#26262B] bg-[#121215] transition-colors hover:border-[#4A4B53]"
                >
                  <Link
                    href={`/sites/${site.slug}`}
                    className="block overflow-hidden border-b border-[#26262B] bg-[#09090B]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={site.image}
                        alt={site.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#9CA0AA]">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="inline-block h-2 w-2"
                          style={{ backgroundColor: site.accent }}
                          aria-hidden="true"
                        />
                        <span>{site.index}</span>
                        <span className="text-[#4A4B53]">/</span>
                        <span>{site.city}</span>
                      </div>
                      <span>{site.startingPrice}</span>
                    </div>

                    <div className="mt-4">
                      <h3 className="text-xl font-semibold tracking-tight text-[#F2F1EC] sm:text-2xl">
                        {site.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#9CA0AA]">
                        {site.focus}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#C2C5CC]">
                        {site.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {site.highlights.map((item) => (
                        <span
                          key={item}
                          className="border border-[#26262B] bg-[#18181C] px-2.5 py-1 font-mono text-[11px] text-[#9CA0AA]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#26262B]">
                      <Link
                        href={`/sites/${site.slug}`}
                        className="inline-flex min-h-[44px] w-full items-center justify-between border border-[#26262B] bg-[#18181C] px-4 text-sm font-medium text-[#F2F1EC] transition-colors hover:border-[#F2F1EC] hover:bg-[#F2F1EC] hover:text-[#09090B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B]"
                      >
                        <span>Open live site</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* What Every Gym Site Includes */}
        <section id="included" className="border-b border-[#26262B] scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[#9CA0AA]">
                  What we build
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F2F1EC]">
                  What every gym site includes.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#9CA0AA]">
                  No bloated sliders or filler pages. Only the sections people
                  check before they walk through the door.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[#26262B] border-y border-[#26262B]">
                  {PORTFOLIO_FEATURES.map((feature) => (
                    <div
                      key={feature.index}
                      className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <span className="font-mono text-xs text-[#E05A2B] sm:col-span-1">
                        {feature.index}
                      </span>
                      <h3 className="text-lg font-semibold text-[#F2F1EC] sm:col-span-4">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#9CA0AA] sm:col-span-7">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#E05A2B]">
                  Contact
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F2F1EC] sm:text-4xl">
                  Build your gym site.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#9CA0AA]">
                  Pick one of the four layouts as a starting point or ask for a
                  custom build around your floor, schedule, and membership
                  plans.
                </p>

                <dl className="mt-8 divide-y divide-[#26262B] border-y border-[#26262B] text-sm">
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#9CA0AA]">Focus</dt>
                    <dd className="font-mono text-xs text-[#F2F1EC]">
                      Gyms &amp; Training Clubs
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#9CA0AA]">Typical delivery</dt>
                    <dd className="font-mono text-xs text-[#F2F1EC]">
                      7 to 14 days
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#9CA0AA]">Pricing format</dt>
                    <dd className="font-mono text-xs text-[#F2F1EC]">
                      Fixed project scope
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <PortfolioContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#26262B] bg-[#09090B]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-xs text-[#9CA0AA] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-[#F2F1EC]">
            <span
              className="inline-block h-2 w-2 bg-[#E05A2B]"
              aria-hidden="true"
            />
            <span className="font-semibold">Forge Gym Web</span>
          </div>
          <p className="font-mono">
            Dark websites built strictly for gyms and fitness clubs.
          </p>
        </div>
      </footer>
    </div>
  );
}
