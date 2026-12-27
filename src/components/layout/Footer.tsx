import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

export function Footer() {
  return (
    <footer className="surface-basalt border-t border-[rgba(238,240,236,0.14)]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[15px] font-semibold tracking-[-0.01em] text-[#eef0ec]">
              {profile.brand}
            </p>
            <p className="mt-1 text-sm text-[#b2b8b3]">{profile.name}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#b2b8b3]">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex min-h-[44px] items-center gap-1 text-[#eef0ec] editorial-link decoration-[rgba(238,240,236,0.3)] hover:text-[#8ad4bc] hover:decoration-[#8ad4bc]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="btn-arrow-up h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex min-h-[44px] items-center gap-1 text-[#eef0ec] editorial-link decoration-[rgba(238,240,236,0.3)] hover:text-[#8ad4bc] hover:decoration-[#8ad4bc]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="btn-arrow-up h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <TransitionLink
              href="/projects/vecta"
              transitionLabel="Vecta"
              className="inline-flex min-h-[44px] items-center text-[#b2b8b3] transition-colors duration-[180ms] hover:text-[#eef0ec]"
            >
              Vecta
            </TransitionLink>
            <TransitionLink
              href="/projects/patawi-brewspace"
              transitionLabel="Patawi BrewSpace"
              className="inline-flex min-h-[44px] items-center text-[#b2b8b3] transition-colors duration-[180ms] hover:text-[#eef0ec]"
            >
              Patawi BrewSpace
            </TransitionLink>
          </div>
        </div>

        <div className="mt-10 border-t border-[rgba(238,240,236,0.1)] pt-6 text-[13px] text-[#8f9891]">
          © 2026 {profile.name} · {profile.brand}
        </div>
      </div>
    </footer>
  );
}
