import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CornerMarks } from "@/components/ui/CornerMarks";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

const pillars = [
  {
    num: "01",
    title: "Full-Stack Web & Operations",
    body: "Storefronts, auth-gated consoles, relational databases, and practical payment flows designed to stay clear and maintainable in production.",
    proof: "Patawi BrewSpace · Next.js 16 · Supabase RLS · QRIS",
    href: "/projects/patawi-brewspace",
    label: "See Patawi case study",
  },
  {
    num: "02",
    title: "Local-First & Cross-Platform Apps",
    body: "Privacy-respecting desktop and mobile applications with local persistence, native performance, and transparent offline-first architecture.",
    proof: "Vecta v0.5.2 · Tauri 2 · Rust · SQLite · Android APK",
    href: "/projects/vecta",
    label: "See Vecta case study",
  },
  {
    num: "03",
    title: "Data Analytics & Structured Execution",
    body: "Breaking ambiguous problems into clear taxonomies, verifiable decisions, and disciplined cross-division coordination.",
    proof: "UKDW Data Analytics · OKAP 2026 · MASASI 2026",
    href: "#experience",
    label: "View leadership track",
  },
] as const;

const quickFacts = [
  { label: "Vecta", value: "v0.5.2 · MIT" },
  { label: "Patawi", value: "14 live SKUs" },
  { label: "GitHub", value: "Solo contributor" },
  { label: "Credentials", value: "2 verified certs" },
] as const;

export function ValuePillarsSection() {
  return (
    <section
      id="value"
      aria-labelledby="value-heading"
      className="surface-silver relative z-10 overflow-x-clip border-t border-[rgba(16,19,18,0.12)] py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="value-heading" className="display-chapter text-[#101312]">
              What I Can Help{" "}
              <span className="serif-soul text-[1.12em] text-[#1c5e4e]">
                Build
              </span>
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#444c47]">
              Three practical ways I contribute to a team or product—each
              anchored strictly in shipped repositories or documented roles.
            </p>
          </div>

          {/* Quick recruiter scan strip */}
          <dl className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[12px] border border-[rgba(16,19,18,0.12)] bg-[#f8f9f5] px-5 py-3 text-[13px]">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-2">
                <dt className="text-[#444c47]">{fact.label}</dt>
                <dd className="font-mono text-[12px] font-medium tabular-nums text-[#101312]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const isInternalPage = pillar.href.startsWith("/projects/");
            return (
              <SpotlightCard
                key={pillar.num}
                as="article"
                tone="light"
                cursorLabel={isInternalPage ? "Open" : "Jump"}
                className="flex flex-col justify-between rounded-[14px] border border-[rgba(16,19,18,0.13)] bg-[#f8f9f5] p-7 sm:p-8 transition-colors duration-[240ms] hover:border-[#1c5e4e]"
              >
                <CornerMarks tone="light" insetClass="inset-3" />

                <div className="relative z-10">
                  <span className="serif-soul text-[42px] leading-none text-[#1c5e4e]">
                    {pillar.num}
                  </span>
                  <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#101312]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#444c47]">
                    {pillar.body}
                  </p>
                </div>

                <div className="relative z-10 mt-7 border-t border-[rgba(16,19,18,0.1)] pt-4">
                  <p className="font-mono text-[11.5px] leading-relaxed text-[#444c47]">
                    {pillar.proof}
                  </p>
                  {isInternalPage ? (
                    <TransitionLink
                      href={pillar.href}
                      transitionLabel={
                        pillar.num === "01" ? "Patawi BrewSpace" : "Vecta"
                      }
                      className="btn-press mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-[13.5px] font-semibold text-[#1c5e4e] hover:text-[#101312]"
                    >
                      <span>{pillar.label}</span>
                      <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
                    </TransitionLink>
                  ) : (
                    <a
                      href={pillar.href}
                      className="btn-press mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-[13.5px] font-semibold text-[#1c5e4e] hover:text-[#101312]"
                    >
                      <span>{pillar.label}</span>
                      <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
