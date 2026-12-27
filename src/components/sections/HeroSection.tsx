import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="surface-basalt relative flex min-h-[100svh] flex-col justify-between pt-[72px] overflow-x-clip"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="display-hero text-[#eef0ec]">
              <span className="line-mask">
                <span data-hero-line className="inline-block">
                  Curious by
                </span>
              </span>
              <span className="line-mask">
                <span data-hero-line className="inline-block">
                  Nature.
                </span>
              </span>
            </h1>

            <p
              data-hero-reveal
              className="mt-6 text-xl font-semibold tracking-[-0.015em] text-[#eef0ec] sm:text-2xl"
            >
              {profile.name}
            </p>

            <p
              data-hero-reveal
              className="mt-2 max-w-[54ch] text-base font-medium leading-relaxed text-[#8ad4bc] sm:text-[17px]"
            >
              Building with Purpose.
            </p>

            <p
              data-hero-reveal
              className="mt-2.5 max-w-[54ch] text-[15px] leading-relaxed text-[#b2b8b3] sm:text-base"
            >
              {profile.positioning} — {profile.degree} at {profile.university},{" "}
              {profile.concentration} concentration.
            </p>

            <div
              data-hero-reveal
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <a
                href="#works"
                className="btn-press inline-flex min-h-[48px] items-center gap-2.5 bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#101312] hover:bg-[#8ad4bc]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="#contact"
                className="editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#eef0ec] hover:text-[#8ad4bc]"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end w-full max-w-[460px]">
            <div
              data-hero-plate
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#171c1a] sm:aspect-[3/4]"
            >
              <img
                data-hero-plate-img
                src="/images/editorial/hero-concrete.jpg"
                alt="Monochrome architectural poured concrete walls and diagonal staircases lit by crisp daylight"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[rgba(238,240,236,0.12)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 sm:px-8 lg:px-14">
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
            className="text-[12px] tracking-[0.06em] text-[#8f9891]"
          >
            {profile.city}
          </span>
        </div>
      </div>
    </section>
  );
}
