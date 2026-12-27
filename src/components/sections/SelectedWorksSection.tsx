import { ArrowRight, ArrowUpRight } from "lucide-react";
import { vectaCaseStudy, patawiCaseStudy } from "@/content/projects";
import { VectaArchitectureDiagram } from "@/components/projects/VectaArchitectureDiagram";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

export function SelectedWorksSection() {
  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="surface-basalt py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-scroll-reveal
          className="flex flex-col gap-4 pb-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2 id="works-heading" className="display-chapter text-[#eef0ec]">
            Selected Works
          </h2>
          <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#b2b8b3]">
            Two verified projects built and audited directly from source code
            and live behavior. No invented entries or metrics.
          </p>
        </div>

        <div
          data-draw-rule
          className="h-px w-full bg-[rgba(238,240,236,0.16)]"
          aria-hidden="true"
        />

        {/* Project A: Vecta */}
        <article className="grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div data-scroll-reveal className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#8ad4bc]">
              <span>{vectaCaseStudy.category}</span>
              <span aria-hidden="true" className="text-[#8f9891]">
                /
              </span>
              <span className="font-mono">{vectaCaseStudy.version}</span>
            </div>

            <h3 className="display-project mt-4 text-[#eef0ec]">
              {vectaCaseStudy.title}
            </h3>

            <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.68] text-[#b2b8b3] sm:text-[17px]">
              {vectaCaseStudy.tagline}
            </p>

            <dl
              data-stagger-group
              className="mt-8 grid grid-cols-1 gap-4 border-t border-[rgba(238,240,236,0.12)] pt-6 sm:grid-cols-2"
            >
              {vectaCaseStudy.facts.map((fact) => (
                <div key={fact.label} data-stagger-item>
                  <dt className="text-[12px] uppercase tracking-[0.08em] text-[#8f9891]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <TransitionLink
                href="/projects/vecta"
                transitionLabel="Vecta"
                className="btn-press inline-flex min-h-[48px] items-center gap-2.5 bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#101312] hover:bg-[#8ad4bc]"
              >
                <span>Read Case Study</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </TransitionLink>
              <a
                href={vectaCaseStudy.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#eef0ec] hover:text-[#8ad4bc]"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <VectaArchitectureDiagram />
          </div>
        </article>

        <div
          data-draw-rule
          className="h-px w-full bg-[rgba(238,240,236,0.16)]"
          aria-hidden="true"
        />

        {/* Project B: Patawi BrewSpace */}
        <article className="grid grid-cols-1 items-center gap-12 pt-16 sm:pt-20 lg:grid-cols-12 lg:gap-14 lg:pt-24">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {patawiCaseStudy.gallery.map((photo, index) => {
                const depth = index === 0 ? "22" : index === 1 ? "8" : "-22";
                return (
                  <div
                    key={photo.src}
                    data-parallax-depth={depth}
                    className={`overflow-hidden bg-[#171c1a] ${
                      index === 0 ? "sm:translate-y-4" : index === 2 ? "sm:-translate-y-4" : ""
                    }`}
                  >
                    <div
                      data-shutter-reveal
                      className="aspect-square overflow-hidden"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-[480ms] ease-out hover:scale-[1.06]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-8 text-[12px] text-[#8f9891]">
              Actual product line photography from the Patawi BrewSpace repository (Fijne Dag, Mazzel Dragger, Robusta — 14 live SKUs).
            </p>
          </div>

          <div
            data-scroll-reveal
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#8ad4bc]">
              <span>{patawiCaseStudy.category}</span>
            </div>

            <h3 className="display-project mt-4 text-[#eef0ec]">
              {patawiCaseStudy.title}
            </h3>

            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.68] text-[#b2b8b3] sm:text-[17px]">
              {patawiCaseStudy.tagline}
            </p>

            <dl
              data-stagger-group
              className="mt-8 grid grid-cols-1 gap-4 border-t border-[rgba(238,240,236,0.12)] pt-6 sm:grid-cols-2"
            >
              {patawiCaseStudy.facts.map((fact) => (
                <div key={fact.label} data-stagger-item>
                  <dt className="text-[12px] uppercase tracking-[0.08em] text-[#8f9891]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <TransitionLink
                href="/projects/patawi-brewspace"
                transitionLabel="Patawi BrewSpace"
                className="btn-press inline-flex min-h-[48px] items-center gap-2.5 bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#101312] hover:bg-[#8ad4bc]"
              >
                <span>Read Case Study</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </TransitionLink>
              <a
                href={patawiCaseStudy.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#eef0ec] hover:text-[#8ad4bc]"
              >
                <span>Live App</span>
                <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
