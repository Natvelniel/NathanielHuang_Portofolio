"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";
import { RollingText } from "@/components/ui/RollingText";
import { BrandMark } from "@/components/ui/BrandMark";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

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
    <footer className="relative z-10 border-t border-[rgba(200,205,212,0.11)]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-3">
            <BrandMark size={28} />
            <div>
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-[#f5f5f3]">
                {profile.brand}
              </p>
              <p className="text-sm text-[#9299a3]">{profile.name}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9299a3]">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex min-h-[44px] items-center gap-1 text-[#f5f5f3]"
            >
              <RollingText label="GitHub" accentClass="text-[#c8cdd4]" />
              <ArrowUpRight className="btn-arrow-up h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex min-h-[44px] items-center gap-1 text-[#f5f5f3]"
            >
              <RollingText label="LinkedIn" accentClass="text-[#c8cdd4]" />
              <ArrowUpRight className="btn-arrow-up h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <TransitionLink
              href="/projects/vecta"
              transitionLabel="Vecta"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#9299a3] hover:text-[#f5f5f3]"
            >
              <RollingText label="Vecta" accentClass="text-[#f5f5f3]" />
            </TransitionLink>
            <TransitionLink
              href="/projects/patawi-brewspace"
              transitionLabel="Patawi BrewSpace"
              className="inline-flex min-h-[44px] items-center text-[#9299a3] hover:text-[#f5f5f3]"
            >
              <RollingText label="Patawi BrewSpace" accentClass="text-[#f5f5f3]" />
            </TransitionLink>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[rgba(200,205,212,0.09)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#9299a3]">
            © 2026 {profile.name} · {profile.brand}
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="btn-press group inline-flex min-h-[44px] w-fit items-center gap-2 text-[13px] font-medium text-[#9299a3] hover:text-[#f5f5f3]"
          >
            <RollingText label="Back to top" accentClass="text-[#f5f5f3]" />
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-[200ms] ease-out group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
