import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { vectaCaseStudy, patawiCaseStudy, type FeatureStatus } from "@/content/projects";
import { CaseStudyNav, type CaseStudySectionGroup } from "@/components/projects/CaseStudyNav";
import { VectaArchitectureDiagram } from "@/components/projects/VectaArchitectureDiagram";
import { CaseStudyMotionScope } from "@/components/ui/MotionProvider";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

export const metadata: Metadata = {
  title: "Vecta Case Study",
  description:
    "Verified architecture, feature status, and technical implementation notes for Vecta—a local-first career intelligence application built with Tauri 2, Rust, SQLite, and Vue 3.",
};

const statusStyle: Record<FeatureStatus, string> = {
  Implemented: "bg-[#f5f5f3] text-[#08090a]",
  "Implemented (Optional)":
    "bg-[rgba(200,205,212,0.1)] text-[#f5f5f3] border border-[rgba(200,205,212,0.26)]",
  "Implemented (Auth-Gated)":
    "bg-[rgba(200,205,212,0.1)] text-[#f5f5f3] border border-[rgba(200,205,212,0.26)]",
  "Partially Shipped":
    "bg-[rgba(200,205,212,0.06)] text-[#c8cdd4] border border-[rgba(200,205,212,0.3)]",
  "Planned / Prepared":
    "bg-transparent text-[#9299a3] border border-[rgba(200,205,212,0.2)]",
};

const sectionGroups: CaseStudySectionGroup[] = [
  {
    heading: "Context",
    items: [
      { id: "overview", label: "Overview" },
      { id: "problem", label: "Problem Context" },
      { id: "goals", label: "Product Goals" },
    ],
  },
  {
    heading: "Architecture & Proof",
    items: [
      { id: "features", label: "Core Features & Status" },
      { id: "architecture", label: "Technical Architecture" },
      { id: "stack", label: "Technology Stack" },
    ],
  },
  {
    heading: "Process & Decisions",
    items: [
      { id: "process", label: "Development Process" },
      { id: "decisions", label: "Challenges & Decisions" },
      { id: "future", label: "Documented Next Steps" },
    ],
  },
];

export default function VectaCaseStudyPage() {
  return (
    <CaseStudyMotionScope>
      {/* Cool Titanium Monochrome opening header over LivingCanvas */}
      <section className="relative overflow-hidden text-[#f5f5f3] pt-[112px] pb-20 sm:pt-[128px] sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <TransitionLink
            href="/#works"
            transitionLabel="The Curious Builder"
            className="btn-press inline-flex min-h-[44px] items-center gap-2 text-sm text-[#9299a3] hover:text-[#f5f5f3]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Selected Works</span>
          </TransitionLink>

          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#c8cdd4]"
              >
                <span>{vectaCaseStudy.category}</span>
                <span aria-hidden="true" className="text-[#9299a3]">
                  /
                </span>
                <span>{vectaCaseStudy.projectType}</span>
                <span aria-hidden="true" className="text-[#9299a3]">
                  /
                </span>
                <span className="font-mono">{vectaCaseStudy.version}</span>
              </div>

              <h1 className="display-hero mt-4 text-[#f5f5f3]">
                <span className="line-mask">
                  <span data-hero-line className="inline-block">
                    {vectaCaseStudy.title}
                  </span>
                </span>
              </h1>

              <p
                data-hero-reveal
                className="mt-6 max-w-[60ch] text-[17px] leading-[1.65] text-[#9299a3] sm:text-lg"
              >
                {vectaCaseStudy.tagline}
              </p>

              <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={vectaCaseStudy.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#dce0e6]"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
                </a>
                <a
                  href={vectaCaseStudy.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#f5f5f3] hover:text-[#c8cdd4]"
                >
                  <span>Latest Release ({vectaCaseStudy.version})</span>
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div data-hero-reveal className="lg:col-span-5">
              <dl className="grid grid-cols-1 gap-5 border-t border-[rgba(200,205,212,0.16)] pt-6 sm:grid-cols-2">
                {vectaCaseStudy.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[12px] uppercase tracking-[0.08em] text-[#9299a3]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 border-t border-[rgba(200,205,212,0.1)] pt-4 text-[13px] leading-relaxed text-[#9299a3]">
                Platforms: {vectaCaseStudy.platforms}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Monochrome Deep-Dive */}
      <section className="relative z-10 border-t border-[rgba(200,205,212,0.12)] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <CaseStudyNav
              groups={sectionGroups}
              nextProject={{
                href: `/projects/${patawiCaseStudy.slug}`,
                title: patawiCaseStudy.title,
                category: patawiCaseStudy.category,
              }}
            />

            <div className="lg:col-span-9 space-y-20">
              <section id="overview" data-scroll-reveal className="scroll-mt-24">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Project Overview
                </h2>
                <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-[#c8cdd4] text-pretty">
                  {vectaCaseStudy.overview}
                </p>
                <p className="mt-5 max-w-[65ch] text-[14px] leading-relaxed text-[#9299a3] border-l-2 border-[#c8cdd4] pl-4">
                  Every capability and architectural layer below is verified
                  directly from the public{" "}
                  <span className="font-mono text-[13px] text-[#f5f5f3]">
                    Natvelniel/Vecta
                  </span>{" "}
                  repository at release{" "}
                  <span className="font-mono text-[13px] text-[#f5f5f3]">
                    {vectaCaseStudy.version}
                  </span>
                  .
                </p>
              </section>

              <section
                id="problem"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Problem Context
                </h2>
                <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-[#9299a3]">
                  {vectaCaseStudy.problemContext}
                </p>
              </section>

              <section
                id="goals"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Product Goals
                </h2>
                <ul className="mt-6 space-y-4 max-w-[68ch]">
                  {vectaCaseStudy.productGoals.map((goal, idx) => (
                    <li
                      key={goal}
                      className="flex gap-4 border-b border-[rgba(200,205,212,0.1)] pb-4 text-[16px] leading-relaxed text-[#c8cdd4]"
                    >
                      <span className="font-mono text-[12px] font-medium tabular-nums text-[#c8cdd4] pt-1">
                        0{idx + 1}
                      </span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section
                id="features"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Core Features &amp; Implementation Status
                </h2>
                <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-[#9299a3]">
                  Each capability below is classified directly from the{" "}
                  <span className="font-mono text-[13px] text-[#c8cdd4]">main</span>{" "}
                  branch of{" "}
                  <span className="font-mono text-[13px] text-[#c8cdd4]">
                    Natvelniel/Vecta
                  </span>{" "}
                  at tag{" "}
                  <span className="font-mono text-[13px] text-[#c8cdd4]">
                    {vectaCaseStudy.version}
                  </span>
                  .
                </p>

                <ul className="mt-8 border-t border-[rgba(200,205,212,0.14)]">
                  {vectaCaseStudy.features.map((feature) => (
                    <li
                      key={feature.name}
                      className="border-b border-[rgba(200,205,212,0.12)] py-6"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="max-w-[62ch]">
                          <h3 className="text-lg font-semibold text-[#f5f5f3]">
                            {feature.name}
                          </h3>
                          <p className="mt-2 text-[15px] leading-relaxed text-[#9299a3]">
                            {feature.summary}
                          </p>
                          <p className="mt-2 font-mono text-[12px] text-[#c8cdd4]">
                            Source: {feature.evidence}
                          </p>
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center rounded-[6px] px-2.5 py-1 text-[12px] font-semibold ${statusStyle[feature.status]}`}
                        >
                          {feature.status}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section
                id="architecture"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Technical Architecture
                </h2>
                <p className="mt-4 mb-8 max-w-[65ch] text-[16px] leading-relaxed text-[#9299a3]">
                  A single Cargo workspace isolates reusable domain and neural
                  crates from Tauri IPC commands and the Vue 3 interface, while
                  keeping Python scraping and Gemini AI strictly optional.
                </p>
                <div className="max-w-[780px]">
                  <VectaArchitectureDiagram />
                </div>
              </section>

              <section
                id="stack"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Technology Stack
                </h2>
                <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {vectaCaseStudy.stack.map((group) => (
                    <div key={group.layer} className="surface-recessed p-5">
                      <dt className="font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#c8cdd4]">
                        {group.layer}
                      </dt>
                      <dd className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-[#f5f5f3]">
                        {group.items.map((item) => (
                          <div key={item}>{item}</div>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section
                id="process"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Development Process
                </h2>
                <ul className="mt-6 space-y-4 max-w-[68ch] text-[16px] leading-relaxed text-[#9299a3]">
                  {vectaCaseStudy.developmentProcess.map((step) => (
                    <li
                      key={step}
                      className="border-b border-[rgba(200,205,212,0.1)] pb-4"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </section>

              <section
                id="decisions"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Challenges &amp; Decisions
                </h2>
                <div className="mt-8 space-y-8 max-w-[68ch]">
                  {vectaCaseStudy.decisions.map((decision) => (
                    <div key={decision.title}>
                      <h3 className="text-xl font-semibold text-[#f5f5f3]">
                        {decision.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[1.7] text-[#9299a3]">
                        {decision.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section
                id="future"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Documented Next Steps
                </h2>
                <p className="mt-4 max-w-[65ch] text-[16px] leading-[1.7] text-[#9299a3]">
                  {vectaCaseStudy.futureNote}
                </p>
              </section>

              <div className="flex flex-col gap-6 border-t border-[rgba(200,205,212,0.16)] pt-12 sm:flex-row sm:items-center sm:justify-between">
                <TransitionLink
                  href="/#works"
                  transitionLabel="The Curious Builder"
                  className="btn-press inline-flex min-h-[48px] items-center gap-2 text-[15px] font-semibold text-[#f5f5f3] editorial-link decoration-[#c8cdd4] hover:text-[#c8cdd4]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </TransitionLink>

                <TransitionLink
                  href={`/projects/${patawiCaseStudy.slug}`}
                  transitionLabel={patawiCaseStudy.title}
                  className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] bg-[#f5f5f3] px-6 py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#c8cdd4]"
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
