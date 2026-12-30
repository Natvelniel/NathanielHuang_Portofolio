import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { patawiCaseStudy, vectaCaseStudy, type FeatureStatus } from "@/content/projects";
import { CaseStudyNav, type CaseStudySectionGroup } from "@/components/projects/CaseStudyNav";
import { CaseStudyMotionScope } from "@/components/ui/MotionProvider";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

export const metadata: Metadata = {
  title: "Patawi BrewSpace Case Study",
  description:
    "Verified features, technical stack, and engineering decisions for Patawi BrewSpace—a fullstack coffee ordering storefront and admin console built with Next.js 16 and Supabase.",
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
    heading: "Product & Imagery",
    items: [
      { id: "overview", label: "Overview" },
      { id: "context", label: "Product Context" },
      { id: "gallery", label: "Product Imagery" },
    ],
  },
  {
    heading: "Engineering & Delivery",
    items: [
      { id: "features", label: "Application Features" },
      { id: "implementation", label: "Technical Implementation" },
      { id: "decisions", label: "Challenges & Decisions" },
      { id: "contribution", label: "Contribution" },
    ],
  },
];

export default function PatawiCaseStudyPage() {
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
                <span>{patawiCaseStudy.category}</span>
                <span aria-hidden="true" className="text-[#9299a3]">
                  /
                </span>
                <span>{patawiCaseStudy.projectType}</span>
              </div>

              <h1 className="display-hero mt-4 text-[#f5f5f3]">
                <span className="line-mask">
                  <span data-hero-line className="inline-block">
                    {patawiCaseStudy.title}
                  </span>
                </span>
              </h1>

              <p
                data-hero-reveal
                className="mt-6 max-w-[60ch] text-[17px] leading-[1.65] text-[#9299a3] sm:text-lg"
              >
                {patawiCaseStudy.tagline}
              </p>

              <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={patawiCaseStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#dce0e6]"
                >
                  <span>Visit Live App</span>
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
                </a>
                <a
                  href={patawiCaseStudy.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#f5f5f3] hover:text-[#c8cdd4]"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div data-hero-reveal className="lg:col-span-5">
              <dl className="grid grid-cols-1 gap-5 border-t border-[rgba(200,205,212,0.16)] pt-6 sm:grid-cols-2">
                {patawiCaseStudy.facts.map((fact) => (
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
                href: `/projects/${vectaCaseStudy.slug}`,
                title: vectaCaseStudy.title,
                category: vectaCaseStudy.category,
              }}
            />

            <div className="lg:col-span-9 space-y-20">
              <section id="overview" data-scroll-reveal className="scroll-mt-28">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Project Overview
                </h2>
                <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-[#c8cdd4]">
                  {patawiCaseStudy.overview}
                </p>
              </section>

              <section
                id="context"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Product Context
                </h2>
                <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-[#9299a3]">
                  {patawiCaseStudy.productContext}
                </p>
              </section>

              <section
                id="gallery"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Product Line Imagery
                </h2>
                <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-[#9299a3]">
                  Verified packaging assets shipped inside the{" "}
                  <span className="font-mono text-[13px] text-[#c8cdd4]">
                    Natvelniel/PatawiBrewspace
                  </span>{" "}
                  repository.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {patawiCaseStudy.gallery.map((photo) => (
                    <figure key={photo.src}>
                      <div
                        data-shutter-reveal
                        className="aspect-square overflow-hidden rounded-[12px] bg-[#121417] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.8)]"
                      >
                        <img
                          src={photo.src}
                          width={600}
                          height={600}
                          alt={photo.alt}
                          loading="lazy"
                          className="content-image-frame h-full w-full rounded-[12px] object-cover object-top transition-transform duration-[320ms] ease-out hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="mt-3 text-[13px] leading-relaxed text-[#9299a3]">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              <section
                id="features"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Application Features
                </h2>
                <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-[#9299a3]">
                  Verified against both the live deployment on December 27, 2026
                  and the source repository. No live orders or payments were
                  submitted during verification.
                </p>

                <ul className="mt-8 border-t border-[rgba(200,205,212,0.14)]">
                  {patawiCaseStudy.features.map((feature) => (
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
                            Evidence: {feature.evidence}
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
                id="implementation"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Technical Implementation
                </h2>
                <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {patawiCaseStudy.stack.map((group) => (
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
                id="decisions"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Challenges &amp; Decisions
                </h2>
                <div className="mt-8 space-y-8 max-w-[68ch]">
                  {patawiCaseStudy.decisions.map((decision) => (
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
                id="contribution"
                data-scroll-reveal
                className="scroll-mt-28 border-t border-[rgba(200,205,212,0.14)] pt-14"
              >
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
                  Development Contribution
                </h2>
                <p className="mt-4 max-w-[65ch] text-[16px] leading-[1.7] text-[#9299a3]">
                  {patawiCaseStudy.contributionNote}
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
                  href={`/projects/${vectaCaseStudy.slug}`}
                  transitionLabel={vectaCaseStudy.title}
                  className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] bg-[#f5f5f3] px-6 py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#c8cdd4]"
                >
                  <span>Next: {vectaCaseStudy.title}</span>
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
