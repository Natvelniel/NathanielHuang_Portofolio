"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";
import { RollingText } from "@/components/ui/RollingText";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  const { scrollToTopImmediate, scrollToY } = useSmoothScroll();

  function handleBackToTop() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scrollToTopImmediate();
      return;
    }
    scrollToY(0, 1.0);
  }

  return (
    <footer className="surface-basalt border-t border-[rgba(238,240,236,0.14)]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-3">
            <BrandMark size={28} variant="dark" />
            <div>
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-[#eef0ec]">
                {profile.brand}
              </p>
              <p className="text-sm text-[#b2b8b3]">{profile.name}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#b2b8b3]">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex min-h-[44px] items-center gap-1 text-[#eef0ec]"
            >
              <RollingText label="GitHub" />
              <ArrowUpRight className="btn-arrow-up h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex min-h-[44px] items-center gap-1 text-[#eef0ec]"
            >
              <RollingText label="LinkedIn" />
              <ArrowUpRight className="btn-arrow-up h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <TransitionLink
              href="/projects/vecta"
              transitionLabel="Vecta"
              className="inline-flex min-h-[44px] items-center text-[#b2b8b3] hover:text-[#eef0ec]"
            >
              <RollingText label="Vecta" />
            </TransitionLink>
            <TransitionLink
              href="/projects/patawi-brewspace"
              transitionLabel="Patawi BrewSpace"
              className="inline-flex min-h-[44px] items-center text-[#b2b8b3] hover:text-[#eef0ec]"
            >
              <RollingText label="Patawi BrewSpace" />
            </TransitionLink>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[rgba(238,240,236,0.1)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#8f9891]">
            © 2026 {profile.name} · {profile.brand}
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="btn-press group inline-flex min-h-[40px] w-fit items-center gap-2 text-[13px] font-medium text-[#b2b8b3] hover:text-[#8ad4bc]"
          >
            <RollingText label="Back to top" />
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-[220ms] ease-out group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
