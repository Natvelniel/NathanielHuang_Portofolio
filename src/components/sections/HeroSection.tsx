import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { CornerMarks } from "@/components/ui/CornerMarks";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="hero-atmosphere relative overflow-x-clip pt-[72px]"
    >
      <div
        data-hero-stage
        className="flex min-h-[calc(100svh-72px)] flex-col justify-between"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="display-hero text-[#eef0ec]">
                <span className="line-mask">
                  <span data-hero-line="primary" className="inline-block">
                    Curious by
                  </span>
                </span>
                <span className="line-mask">
                  <span
                    data-hero-line="serif"
                    className="serif-soul inline-block text-[1.12em] text-[#8ad4bc] pr-3"
                  >
                    Nature.
                  </span>
                </span>
              </h1>

              {/* Drawing architectural hairline accent */}
              <div
                data-hero-rule
                className="mt-6 h-px w-24 bg-[#8ad4bc]/70 origin-left"
                aria-hidden="true"
              />

              <p
                data-hero-reveal
                className="mt-5 text-xl font-semibold tracking-[-0.015em] text-[#eef0ec] sm:text-2xl"
              >
                {profile.name}
              </p>

              <p
                data-hero-reveal
                className="mt-1.5 max-w-[54ch] text-base font-medium leading-relaxed text-[#b2b8b3] sm:text-[17px]"
              >
                Building with Purpose.
              </p>

              <p
                data-hero-reveal
                className="mt-2.5 max-w-[54ch] text-[15px] leading-relaxed text-[#8f9891] sm:text-base"
              >
                {profile.positioning} — {profile.degree} at {profile.university},{" "}
                {profile.concentration} concentration.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <span data-hero-cta data-magnetic>
                  <a
                    href="#works"
                    data-cursor="Explore"
                    className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[9px] bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#101312] hover:bg-[#8ad4bc]"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                  </a>
                </span>
                <Link
                  data-hero-cta
                  href="#contact"
                  className="editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#eef0ec] hover:text-[#8ad4bc]"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="relative z-10 w-full max-w-[430px] lg:col-span-5 lg:justify-self-end">
              <div
                data-hero-tilt
                style={{ perspective: "1200px" }}
                className="relative"
              >
                <div
                  data-hero-plate
                  data-cursor="Study"
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] bg-[#141816] ring-1 ring-[rgba(238,240,236,0.12)] sm:aspect-[3/4] max-h-[62svh] lg:max-h-[66svh] shadow-[0_32px_72px_-24px_rgba(0,0,0,0.62)]"
                >
                  <img
                    data-hero-plate-img
                    src="/images/editorial/hero-concrete.jpg"
                    alt="Monochrome architectural poured concrete walls and diagonal staircases lit by crisp daylight"
                    className="hero-photo-initial h-full w-full object-cover object-center will-change-transform"
                  />
                  {/* Calm darkroom shutter veil for unhurried emergence */}
                  <div
                    data-hero-veil
                    className="pointer-events-none absolute inset-0 bg-[#121614] border-t border-[#8ad4bc]/45"
                    aria-hidden="true"
                  />
                  <CornerMarks tone="teal" insetClass="inset-3.5" />
                  <div data-hero-sheen className="plate-sheen" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div
            data-hero-rail-rule
            className="h-px w-full bg-[rgba(238,240,236,0.12)] origin-left"
            aria-hidden="true"
          />
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8 lg:px-14">
            <ol
              aria-label="Philosophy sequence"
              className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[12px] font-medium uppercase tracking-[0.12em]"
            >
              {profile.philosophy.map((item, idx) => (
                <li
                  key={item.step}
                  data-rail-step
                  className={`inline-flex items-center gap-2 ${
                    idx === 0 ? "text-[#8ad4bc]" : "text-[#8f9891]"
                  }`}
                >
                  <span className="font-mono tabular-nums">{item.step}</span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ol>
            <span
              data-rail-step
              className="inline-flex items-center gap-3 text-[12px] tracking-[0.06em] text-[#8f9891]"
            >
              <span className="hidden md:inline font-mono text-[11px] tabular-nums text-[#8f9891]/80">
                7.7956° S · 110.3695° E
              </span>
              <span aria-hidden="true" className="hidden md:inline text-[#3a423e]">
                /
              </span>
              <span>{profile.city}</span>
              <span
                className="scroll-hint-line hidden sm:inline-block h-4 w-px bg-[#8ad4bc]"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
