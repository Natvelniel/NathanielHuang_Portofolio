import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { RollingText } from "@/components/ui/RollingText";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-x-clip pt-[72px] pb-10"
    >
      <div
        data-hero-stage
        className="flex min-h-[calc(100svh-72px)] flex-col justify-between"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-10 sm:px-8 lg:px-14 lg:py-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div data-hero-copy className="lg:col-span-7 will-change-transform">
              <h1 className="display-hero text-[#f5f5f3]">
                <span className="line-mask">
                  <span data-hero-word className="inline-block mr-[0.22em]">
                    Curious
                  </span>
                  <span data-hero-word className="inline-block">
                    by
                  </span>
                </span>
                <span className="block overflow-visible">
                  <span
                    data-hero-serif
                    className="serif-soul inline-block text-[1.14em] text-[#c8cdd4] pr-3 will-change-transform"
                  >
                    Nature.
                  </span>
                </span>
              </h1>

              <div
                data-hero-rule
                className="mt-7 h-px w-24 bg-gradient-to-r from-[#f5f5f3] via-[#c8cdd4]/60 to-transparent"
                aria-hidden="true"
              />

              <p
                data-hero-info
                className="mt-7 text-xl font-semibold tracking-[-0.015em] text-[#f5f5f3] sm:text-2xl"
              >
                {profile.name}
              </p>

              <p
                data-hero-info
                className="mt-1.5 max-w-[52ch] text-base font-medium leading-relaxed text-[#d2d6dc] sm:text-[17px]"
              >
                Building with Purpose.
              </p>

              <p
                data-hero-info
                className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-[#9299a3] sm:text-base text-pretty"
              >
                {profile.positioning}. {profile.degree} at {profile.university},{" "}
                {profile.concentration} concentration.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <div data-hero-cta>
                  <span data-magnetic>
                    {/* Optical alignment: ps-6 pe-[22px] (2px tighter on trailing icon side) */}
                    <a
                      href="#works"
                      className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#dce0e6]"
                    >
                      <span>View Selected Works</span>
                      <ArrowRight
                        className="btn-arrow h-4 w-4"
                        strokeWidth={2}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    </a>
                  </span>
                </div>
                <div data-hero-cta>
                  <Link
                    href="#contact"
                    prefetch={false}
                    className="editorial-sweep min-h-[48px] px-1 text-[15px] font-medium text-[#f5f5f3] hover:text-[#c8cdd4]"
                  >
                    Contact
                  </Link>
                </div>
              </div>

              <div
                data-hero-cta
                className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[oklch(1_0_0/0.09)] pt-5 text-[14px]"
              >
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#9299a3] hover:text-[#f5f5f3]"
                >
                  <RollingText label="GitHub (@Natvelniel)" accentClass="text-[#f5f5f3]" />
                  <ArrowUpRight
                    className="btn-arrow-up h-3.5 w-3.5"
                    strokeWidth={1.75}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#9299a3] hover:text-[#f5f5f3]"
                >
                  <RollingText label="LinkedIn" accentClass="text-[#f5f5f3]" />
                  <ArrowUpRight
                    className="btn-arrow-up h-3.5 w-3.5"
                    strokeWidth={1.75}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Sculpted Brutalist Concrete Monolith with Pure White 1px Inset Outline & Aperture Split */}
            <div className="relative z-10 w-full max-w-[440px] lg:col-span-5 lg:justify-self-end">
              {/* Studio Backlit Rim-Light Halo */}
              <div
                aria-hidden="true"
                className="ambient-breathe-slow pointer-events-none absolute -inset-12 -z-10 rounded-full blur-3xl opacity-80"
                style={{
                  background:
                    "radial-gradient(circle at 52% 48%, rgba(220, 228, 238, 0.18) 0%, rgba(146, 156, 170, 0.055) 45%, transparent 72%)",
                }}
              />

              <div
                data-hero-tilt
                style={{ perspective: "1200px" }}
                className="relative"
              >
                <div
                  data-hero-plate
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] bg-[#0b0d10] shadow-[0_32px_72px_-24px_rgba(0,0,0,0.85)] sm:aspect-[3/4] max-h-[60svh] lg:max-h-[64svh]"
                >
                  <div
                    data-hero-aperture
                    className="h-full w-full overflow-hidden will-change-[clip-path]"
                  >
                    <img
                      data-hero-plate-img
                      src="/images/editorial/hero-concrete.jpg"
                      width={900}
                      height={1125}
                      fetchPriority="high"
                      decoding="async"
                      alt="Monochrome architectural poured concrete planes and diagonal staircases lit by crisp daylight"
                      className="content-image-frame h-full w-full rounded-[14px] object-cover object-center will-change-transform"
                    />
                  </div>

                  {/* Center vertical titanium light seam that splits open during intro */}
                  <div
                    data-hero-seam
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#f5f5f3] to-transparent opacity-0 shadow-[0_0_16px_rgba(245,245,243,0.9)]"
                  />

                  <div data-hero-sheen className="plate-sheen" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[oklch(1_0_0/0.08)]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4 sm:px-8 lg:px-14">
            <ol
              aria-label="Working philosophy sequence"
              className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[12px] font-medium uppercase tracking-[0.09em]"
            >
              {profile.philosophy.map((item, idx) => (
                <li
                  key={item.step}
                  data-hero-rail
                  className={`inline-flex items-center gap-2 ${
                    idx === 0 ? "text-[#f5f5f3]" : "text-[#9299a3]"
                  }`}
                >
                  <span className="font-mono tabular-nums text-[#c8cdd4]">
                    {item.step}
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ol>
            <span data-hero-rail className="text-[12px] text-[#9299a3]">
              {profile.city}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
