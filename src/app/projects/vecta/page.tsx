import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { vectaCaseStudy, patawiCaseStudy, type FeatureStatus } from "@/content/projects";
import { CaseStudyNav } from "@/components/projects/CaseStudyNav";
import { VectaArchitectureDiagram } from "@/components/projects/VectaArchitectureDiagram";
import { CaseStudyMotionScope } from "@/components/ui/MotionProvider";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";
import { CornerMarks } from "@/components/ui/CornerMarks";

export const metadata: Metadata = {
  title: "Vecta Case Study",
  description:
    "Verified architecture, feature status, and technical implementation notes for Vecta—a local-first career intelligence application built with Tauri 2, Rust, SQLite, and Vue 3.",
};

const statusStyle: Record<FeatureStatus, string> = {
  Implemented: "bg-[#1c5e4e] text-[#eef0ec]",
  "Implemented (Optional)": "bg-[#e1e5df] text-[#101312] border border-[rgba(16,19,18,0.22)]",
  "Implemented (Auth-Gated)": "bg-[#e1e5df] text-[#101312] border border-[rgba(16,19,18,0.22)]",
  "Partially Shipped": "bg-[#eef0ec] text-[#101312] border border-[#101312]",
  "Planned / Prepared": "bg-transparent text-[#444c47] border border-[rgba(16,19,18,0.3)]",
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem Context" },
  { id: "goals", label: "Product Goals" },
  { id: "features", label: "Core Features & Status" },
  { id: "architecture", label: "Technical Architecture" },
  { id: "stack", label: "Technology Stack" },
  { id: "process", label: "Development Process" },
  { id: "decisions", label: "Challenges & Decisions" },
  { id: "future", label: "Documented Next Steps" },
];

export default function VectaCaseStudyPage() {
  return (
    <CaseStudyMotionScope>
      {/* Deep teal opening header matching homepage Vecta room */}
      <section className="relative overflow-hidden bg-[#091c1a] text-[#eef0ec] pt-[112px] pb-20 sm:pt-[128px] sm:pb-24">
        <CornerMarks tone="teal" insetClass="inset-x-6 top-[84px] bottom-6 hidden sm:block" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <TransitionLink
            href="/#works"
            transitionLabel="The Curious Builder"
            className="btn-press inline-flex min-h-[44px] items-center gap-2 text-sm text-[#b2b8b3] hover:text-[#8ad4bc]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Selected Works</span>
          </TransitionLink>

          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#8ad4bc]"
              >
                <span>{vectaCaseStudy.category}</span>
                <span aria-hidden="true" className="text-[#8f9891]">
                  /
                </span>
                <span>{vectaCaseStudy.projectType}</span>
                <span aria-hidden="true" className="text-[#8f9891]">
                  /
                </span>
                <span className="font-mono">{vectaCaseStudy.version}</span>
              </div>

              <h1 className="display-hero mt-4 text-[#eef0ec]">
                <span className="line-mask">
                  <span data-hero-line className="inline-block">
                    {vectaCaseStudy.title}
                  </span>
                </span>
              </h1>

              <p
                data-hero-reveal
                className="mt-6 max-w-[60ch] text-[17px] leading-[1.65] text-[#b2b8b3] sm:text-lg"
              >
                {vectaCaseStudy.tagline}
              </p>

              <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={vectaCaseStudy.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-[9px] bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#091c1a] hover:bg-[#8ad4bc]"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={vectaCaseStudy.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#eef0ec] hover:text-[#8ad4bc]"
                >
                  <span>Latest Release ({vectaCaseStudy.version})</span>
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div data-hero-reveal className="lg:col-span-5">
              <dl className="grid grid-cols-1 gap-5 border-t border-[rgba(238,240,236,0.16)] pt-6 sm:grid-cols-2">
                {vectaCaseStudy.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[12px] uppercase tracking-[0.08em] text-[#8f9891]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 border-t border-[rgba(238,240,236,0.1)] pt-4 text-[13px] leading-relaxed text-[#b2b8b3]">
                Platforms: {vectaCaseStudy.platforms}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Silver deep-dive */}
      <section className="surface-silver sheet-seam-light relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <CaseStudyNav
              sections={sections}
              nextProject={{
                href: `/projects/${patawiCaseStudy.slug}`,
                title: patawiCaseStudy.title,
                category: patawiCaseStudy.category,
              }}
            />

            <div className="lg:col-span-9 space-y-20">
              <section id="overview" data-scroll-reveal className="scroll-mt-28">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Project Overview
                </h2>
                <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-[#444c47]">
                  {vectaCaseStudy.overview}
                </p>
                <div className="mt-8 rounded-[14px] border border-[rgba(16,19,18,0.13)] bg-[#e1e5df] p-6">
                  <p className="text-[14px] font-semibold text-[#101312]">
                    UI Screenshots Status
                  </p>
                  <p className="mt-1.5 max-w-[65ch] text-[14px] leading-relaxed text-[#444c47]">
                    No application UI screenshots are published inside the Vecta
                    GitHub repository. Rather than fabricating mockups, this
                    case study presents the verified application icon, source
                    architecture schematic, and codebase audit until real
                    desktop and Android screenshots are supplied by the owner.
                  </p>
                </div>
              </section>

              <section id="problem" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Problem Context
                </h2>
                <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-[#444c47]">
                  {vectaCaseStudy.problemContext}
                </p>
              </section>

              <section id="goals" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Product Goals
                </h2>
                <ul className="mt-6 space-y-4 max-w-[68ch]">
                  {vectaCaseStudy.productGoals.map((goal, idx) => (
                    <li
                      key={goal}
                      className="flex gap-4 border-b border-[rgba(16,19,18,0.1)] pb-4 text-[16px] leading-relaxed text-[#444c47]"
                    >
                      <span className="font-mono text-[12px] font-medium tabular-nums text-[#1c5e4e] pt-1">
                        0{idx + 1}
                      </span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="features" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Core Features &amp; Implementation Status
                </h2>
                <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-[#444c47]">
                  Each capability below is classified directly from the{" "}
                  <span className="font-mono text-[13px]">main</span> branch of{" "}
                  <span className="font-mono text-[13px]">Natvelniel/Vecta</span>{" "}
                  at tag <span className="font-mono text-[13px]">{vectaCaseStudy.version}</span>.
                </p>

                <ul className="mt-8 border-t border-[rgba(16,19,18,0.16)]">
                  {vectaCaseStudy.features.map((feature) => (
                    <li
                      key={feature.name}
                      className="border-b border-[rgba(16,19,18,0.14)] py-6"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="max-w-[62ch]">
                          <h3 className="text-lg font-semibold text-[#101312]">
                            {feature.name}
                          </h3>
                          <p className="mt-2 text-[15px] leading-relaxed text-[#444c47]">
                            {feature.summary}
                          </p>
                          <p className="mt-2 font-mono text-[12px] text-[#444c47]">
                            Source: {feature.evidence}
                          </p>
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center rounded-[7px] px-2.5 py-1 text-[12px] font-semibold ${statusStyle[feature.status]}`}
                        >
                          {feature.status}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="architecture" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Technical Architecture
                </h2>
                <p className="mt-4 mb-8 max-w-[65ch] text-[16px] leading-relaxed text-[#444c47]">
                  A single Cargo workspace isolates reusable domain and neural
                  crates from Tauri IPC commands and the Vue 3 interface, while
                  keeping Python scraping and Gemini AI strictly optional.
                </p>
                <div className="max-w-[780px]">
                  <VectaArchitectureDiagram />
                </div>
              </section>

              <section id="stack" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Technology Stack
                </h2>
                <dl className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {vectaCaseStudy.stack.map((group) => (
                    <div
                      key={group.layer}
                      className="border-t border-[rgba(16,19,18,0.16)] pt-4"
                    >
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#1c5e4e]">
                        {group.layer}
                      </dt>
                      <dd className="mt-2.5 space-y-1 text-[15px] leading-relaxed text-[#101312]">
                        {group.items.map((item) => (
                          <div key={item}>{item}</div>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section id="process" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Development Process
                </h2>
                <ul className="mt-6 space-y-4 max-w-[68ch] text-[16px] leading-relaxed text-[#444c47]">
                  {vectaCaseStudy.developmentProcess.map((step) => (
                    <li
                      key={step}
                      className="border-b border-[rgba(16,19,18,0.1)] pb-4"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="decisions" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Challenges &amp; Decisions
                </h2>
                <div className="mt-8 space-y-8 max-w-[68ch]">
                  {vectaCaseStudy.decisions.map((decision) => (
                    <div key={decision.title}>
                      <h3 className="text-xl font-semibold text-[#101312]">
                        {decision.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[1.7] text-[#444c47]">
                        {decision.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="future" data-scroll-reveal className="scroll-mt-28 border-t border-[rgba(16,19,18,0.16)] pt-14">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101312]">
                  Documented Next Steps
                </h2>
                <p className="mt-4 max-w-[65ch] text-[16px] leading-[1.7] text-[#444c47]">
                  {vectaCaseStudy.futureNote}
                </p>
              </section>

              <div className="flex flex-col gap-6 border-t border-[rgba(16,19,18,0.18)] pt-12 sm:flex-row sm:items-center sm:justify-between">
                <TransitionLink
                  href="/#works"
                  transitionLabel="The Curious Builder"
                  className="btn-press inline-flex min-h-[48px] items-center gap-2 text-[15px] font-semibold text-[#101312] editorial-link decoration-[#1c5e4e] hover:text-[#1c5e4e]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </TransitionLink>

                <TransitionLink
                  href={`/projects/${patawiCaseStudy.slug}`}
                  transitionLabel={patawiCaseStudy.title}
                  className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[9px] bg-[#101312] px-6 py-3 text-[15px] font-semibold text-[#eef0ec] hover:bg-[#1c5e4e]"
                >
                  <span>Next: {patawiCaseStudy.title}</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </CaseStudyMotionScope>
  );
}
