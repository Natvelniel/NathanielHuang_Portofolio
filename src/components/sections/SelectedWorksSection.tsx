"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { vectaCaseStudy, patawiCaseStudy } from "@/content/projects";
import { VectaArchitectureDiagram } from "@/components/projects/VectaArchitectureDiagram";
import { PatawiGalleryStage } from "@/components/projects/PatawiGalleryStage";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function SelectedWorksSection() {
  const { scrollToY } = useSmoothScroll();
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyBgRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<"vecta" | "patawi">("vecta");

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    const bg = stickyBgRef.current;
    if (!outer || !track || !bg) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        // Horizontal slide Vecta -> Patawi
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outer,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              setActiveProject(p >= 0.45 ? "patawi" : "vecta");
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${p})`;
              }
            },
          },
        });

        tl.to(track, { xPercent: -50, ease: "none" }, 0).fromTo(
          bg,
          { backgroundColor: "#091c1a" },
          { backgroundColor: "#2c1810", ease: "none" },
          0,
        );

        return () => {
          tl.kill();
        };
      },
    );

    return () => mm.revert();
  }, []);

  function jumpToProject(target: "vecta" | "patawi") {
    const outer = outerRef.current;
    if (!outer) return;
    const totalScrollable = outer.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetY =
      outer.getBoundingClientRect().top +
      window.scrollY +
      (target === "vecta" ? 0 : totalScrollable);
    scrollToY(targetY, 0.95);
  }

  return (
    <section id="works" aria-labelledby="works-heading" className="relative">
      {/* Desktop: Pinned Horizontal Exhibition with BOLD #091c1a -> #2c1810 transition */}
      <div ref={outerRef} className="hidden lg:block relative h-[240vh]">
        <div
          ref={stickyBgRef}
          className="sticky top-0 h-[100svh] overflow-hidden bg-[#091c1a]"
        >
          {/* Top exhibition switcher bar */}
          <div className="absolute left-0 right-0 top-[84px] z-20 mx-auto flex max-w-[1440px] items-center justify-between px-14 pt-2">
            <h2
              id="works-heading"
              className="text-[15px] font-semibold tracking-[-0.01em] text-[#eef0ec]"
            >
              Selected{" "}
              <span
                className={`serif-soul text-[1.2em] transition-colors duration-[400ms] ${
                  activeProject === "vecta" ? "text-[#8ad4bc]" : "text-[#f3cba5]"
                }`}
              >
                Works
              </span>
            </h2>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => jumpToProject("vecta")}
                className={`text-[13px] font-medium transition-colors duration-[260ms] ${
                  activeProject === "vecta"
                    ? "text-[#8ad4bc]"
                    : "text-[#b2b8b3]/70 hover:text-[#eef0ec]"
                }`}
              >
                01 Vecta
              </button>
              <div className="relative h-[2px] w-24 bg-[rgba(238,240,236,0.2)]">
                <div
                  ref={progressRef}
                  className={`h-full origin-left transition-colors duration-[400ms] ${
                    activeProject === "vecta" ? "bg-[#8ad4bc]" : "bg-[#f3cba5]"
                  }`}
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <button
                type="button"
                onClick={() => jumpToProject("patawi")}
                className={`text-[13px] font-medium transition-colors duration-[260ms] ${
                  activeProject === "patawi"
                    ? "text-[#f3cba5]"
                    : "text-[#b2b8b3]/70 hover:text-[#eef0ec]"
                }`}
              >
                02 Patawi
              </button>
            </div>
          </div>

          {/* 200vw Horizontal Track */}
          <div
            ref={trackRef}
            className="relative z-10 flex h-full w-[200vw] will-change-transform"
          >
            {/* Slide 1: Vecta (#091c1a deep botanical slate-teal) */}
            <article className="relative flex h-full w-[100vw] shrink-0 items-center overflow-hidden pt-32 pb-8">
              <span
                aria-hidden="true"
                className="ambient-word right-[3vw] bottom-6 text-[rgba(138,212,188,0.045)]"
              >
                VECTA
              </span>
              <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-12 px-14">
                <div className="col-span-6">
                  <div className="flex flex-wrap items-center gap-x-3 text-[13px] text-[#8ad4bc]">
                    <span>{vectaCaseStudy.category}</span>
                    <span aria-hidden="true" className="text-[#8eb2aa]">
                      /
                    </span>
                    <span className="font-mono">{vectaCaseStudy.version}</span>
                  </div>

                  <h3 className="display-project mt-3 text-[#eef0ec]">
                    {vectaCaseStudy.title}
                  </h3>

                  <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.62] text-[#c6d6d2]">
                    {vectaCaseStudy.tagline}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[rgba(138,212,188,0.18)] pt-5">
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#8eb2aa]">
                        Taxonomy
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        <CountUpNumber value={23} /> domains ·{" "}
                        <CountUpNumber value={917} /> skills ·{" "}
                        <CountUpNumber value={238} /> roles
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#8eb2aa]">
                        Native Scrapers
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        <CountUpNumber value={6} /> Rust portals (+ Python)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#8eb2aa]">
                        Latest Release
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        v0.5.2 · Nov 27, 2026
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#8eb2aa]">
                        License
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        MIT · Solo GitHub contributor
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-5 py-1">
                    <TransitionLink
                      href="/projects/vecta"
                      transitionLabel="Vecta"
                      data-cursor="View"
                      className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[9px] bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#091c1a] hover:bg-[#8ad4bc]"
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

                <div className="col-span-6">
                  <VectaArchitectureDiagram />
                </div>
              </div>
            </article>

            {/* Slide 2: Patawi BrewSpace (#2c1810 rich roasted espresso) */}
            <article className="relative flex h-full w-[100vw] shrink-0 items-center overflow-hidden pt-32 pb-8">
              <span
                aria-hidden="true"
                className="ambient-word right-[3vw] bottom-6 text-[rgba(243,203,165,0.045)]"
              >
                PATAWI
              </span>
              <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-12 px-14">
                <div className="col-span-7">
                  <PatawiGalleryStage />
                </div>

                <div className="col-span-5">
                  <div className="flex flex-wrap items-center gap-x-3 text-[13px] text-[#f3cba5]">
                    <span>{patawiCaseStudy.category}</span>
                  </div>

                  <h3 className="display-project mt-3 text-[#eef0ec]">
                    {patawiCaseStudy.title}
                  </h3>

                  <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.62] text-[#e0c6ad]">
                    {patawiCaseStudy.tagline}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[rgba(243,203,165,0.22)] pt-5">
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#cbb099]">
                        Live Catalog
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        <CountUpNumber value={14} /> SKUs ·{" "}
                        <CountUpNumber value={3} /> categories
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#cbb099]">
                        Architecture
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        Customer SPA + /admin
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#cbb099]">
                        Stack
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        Next.js 16 · React 19 · Supabase
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#cbb099]">
                        Contributions
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#eef0ec]">
                        <CountUpNumber value={26} /> commits (solo)
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-5 py-1">
                    <TransitionLink
                      href="/projects/patawi-brewspace"
                      transitionLabel="Patawi BrewSpace"
                      data-cursor="View"
                      className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[9px] bg-[#f3cba5] px-6 py-3 text-[15px] font-semibold text-[#2c1810] hover:bg-[#eef0ec]"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                    </TransitionLink>
                    <a
                      href={patawiCaseStudy.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-press editorial-sweep min-h-[48px] px-2 text-[15px] font-medium text-[#eef0ec] hover:text-[#f3cba5]"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet clean vertical fallback with the SAME bold colors */}
      <div className="lg:hidden">
        <article className="bg-[#091c1a] px-5 py-20 sm:px-8">
          <p className="text-[13px] font-medium text-[#8ad4bc]">
            {vectaCaseStudy.category} / {vectaCaseStudy.version}
          </p>
          <h3 className="display-project mt-3 text-[#eef0ec]">
            {vectaCaseStudy.title}
          </h3>
          <p className="mt-4 text-[16px] leading-relaxed text-[#c6d6d2]">
            {vectaCaseStudy.tagline}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <TransitionLink
              href="/projects/vecta"
              transitionLabel="Vecta"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-[9px] bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#091c1a]"
            >
              <span>Read Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
            <a
              href={vectaCaseStudy.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 text-[15px] font-medium text-[#8ad4bc] underline underline-offset-4"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-10">
            <VectaArchitectureDiagram />
          </div>
        </article>

        <article className="bg-[#2c1810] px-5 py-20 sm:px-8">
          <p className="text-[13px] font-medium text-[#f3cba5]">
            {patawiCaseStudy.category}
          </p>
          <h3 className="display-project mt-3 text-[#eef0ec]">
            {patawiCaseStudy.title}
          </h3>
          <p className="mt-4 text-[16px] leading-relaxed text-[#e0c6ad]">
            {patawiCaseStudy.tagline}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <TransitionLink
              href="/projects/patawi-brewspace"
              transitionLabel="Patawi BrewSpace"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-[9px] bg-[#f3cba5] px-6 py-3 text-[15px] font-semibold text-[#2c1810]"
            >
              <span>Read Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
            <a
              href={patawiCaseStudy.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 text-[15px] font-medium text-[#f3cba5] underline underline-offset-4"
            >
              <span>Live App</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-10">
            <PatawiGalleryStage />
          </div>
        </article>
      </div>
    </section>
  );
}
