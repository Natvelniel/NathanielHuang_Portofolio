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
import { RollingText } from "@/components/ui/RollingText";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

type WorksPhase = "vecta-hold" | "shifting" | "patawi-dwell";

export function SelectedWorksSection() {
  const { scrollToY } = useSmoothScroll();
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const phaseBarRef = useRef<HTMLDivElement>(null);
  const prevProjectRef = useRef<"vecta" | "patawi">("vecta");
  const prevPhaseRef = useRef<WorksPhase>("vecta-hold");
  const [activeProject, setActiveProject] = useState<"vecta" | "patawi">("vecta");
  const [phase, setPhase] = useState<WorksPhase>("vecta-hold");

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const vectaStage = track.querySelector<HTMLElement>("[data-vecta-stage]");
        const vectaNodes = track.querySelectorAll<HTMLElement>("[data-vecta-node]");
        const patawiStage = track.querySelector<HTMLElement>("[data-patawi-stage]");
        const vectaWord = track.querySelector<HTMLElement>("[data-vecta-word]");
        const patawiWord = track.querySelector<HTMLElement>("[data-patawi-word]");
        const patawiCards = track.querySelectorAll<HTMLElement>("[data-patawi-card]");
        const patawiBeam = track.querySelector<HTMLElement>("[data-patawi-beam]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outer,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const next: "vecta" | "patawi" = p >= 0.46 ? "patawi" : "vecta";
              if (next !== prevProjectRef.current) {
                prevProjectRef.current = next;
                setActiveProject(next);
              }
              const nextPhase: WorksPhase =
                p < 0.18
                  ? "vecta-hold"
                  : p < 0.66
                    ? "shifting"
                    : "patawi-dwell";
              if (nextPhase !== prevPhaseRef.current) {
                prevPhaseRef.current = nextPhase;
                setPhase(nextPhase);
              }
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${p})`;
              }
              if (phaseBarRef.current) {
                phaseBarRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
              }
            },
          },
        });

        if (vectaStage) {
          tl.fromTo(
            vectaStage,
            { y: 18, scale: 0.985, opacity: 0.85 },
            { y: 0, scale: 1, opacity: 1, duration: 0.15, ease: "power2.out" },
            0,
          );
        }
        if (vectaNodes.length > 0) {
          tl.fromTo(
            vectaNodes,
            { x: 16, opacity: 0.45 },
            {
              x: 0,
              opacity: 1,
              duration: 0.12,
              stagger: 0.025,
              ease: "power3.out",
            },
            0.01,
          );
        }

        tl.to(
          track,
          { xPercent: -50, duration: 0.48, ease: "power1.inOut" },
          0.18,
        );

        if (vectaWord) {
          tl.fromTo(
            vectaWord,
            { xPercent: 0 },
            { xPercent: -18, duration: 0.48, ease: "none" },
            0.18,
          );
        }

        if (patawiWord) {
          tl.fromTo(
            patawiWord,
            { xPercent: 18 },
            { xPercent: -4, duration: 0.65, ease: "none" },
            0.32,
          );
        }

        if (patawiStage) {
          tl.fromTo(
            patawiStage,
            { y: 22, scale: 0.975, opacity: 0.45 },
            { y: 0, scale: 1, opacity: 1, duration: 0.24, ease: "power3.out" },
            0.44,
          );
        }

        if (patawiCards.length === 3) {
          tl.fromTo(
            patawiCards,
            { clipPath: "inset(18% 0% 0% 0% round 12px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 12px)",
              duration: 0.2,
              stagger: 0.035,
              ease: "power3.out",
            },
            0.46,
          );
        }

        // Dedicated Patawi Dwell Buffer (0.66 -> 1.00)
        tl.to(track, { xPercent: -50, duration: 0.34, ease: "none" }, 0.66);

        if (patawiCards.length === 3) {
          tl.fromTo(
            patawiCards[0],
            { y: -10 },
            { y: 6, duration: 0.34, ease: "sine.inOut" },
            0.66,
          )
            .fromTo(
              patawiCards[1],
              { y: 6 },
              { y: -6, duration: 0.34, ease: "sine.inOut" },
              0.66,
            )
            .fromTo(
              patawiCards[2],
              { y: 12 },
              { y: -8, duration: 0.34, ease: "sine.inOut" },
              0.66,
            );
        }

        if (patawiBeam) {
          tl.fromTo(
            patawiBeam,
            { xPercent: -110, opacity: 0 },
            { xPercent: 340, opacity: 0.85, duration: 0.32, ease: "sine.inOut" },
            0.67,
          );
        }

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
    const progress = target === "vecta" ? 0.08 : 0.78;
    const targetY =
      outer.getBoundingClientRect().top +
      window.scrollY +
      totalScrollable * progress;
    scrollToY(targetY, 1.3);
  }

  const phaseLabel =
    phase === "vecta-hold"
      ? "01 Vecta · Local-First Career Engine"
      : phase === "shifting"
        ? "Transitioning to Patawi BrewSpace"
        : "02 Patawi BrewSpace · Coffee Ordering & Admin";

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative scroll-mt-0"
    >
      {/* Desktop 3-Phase Buffered Horizontal Exhibition (340vh) */}
      <div
        ref={outerRef}
        className="hidden lg:block motion-reduce:hidden relative h-[340vh]"
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* Top Exhibition Switcher */}
          <div className="absolute left-0 right-0 top-[82px] z-20 mx-auto flex max-w-[1440px] items-center justify-between border-b border-[oklch(1_0_0/0.08)] px-14 pt-1 pb-3">
            <h2
              id="works-heading"
              className="text-[15px] font-semibold tracking-[-0.01em] text-[#f5f5f3]"
            >
              Selected{" "}
              <span className="serif-soul text-[1.22em] text-[#c8cdd4]">
                Works
              </span>
            </h2>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => jumpToProject("vecta")}
                className={`min-h-[44px] px-1 text-[13px] font-medium transition-colors duration-[240ms] ${
                  activeProject === "vecta"
                    ? "text-[#f5f5f3]"
                    : "text-[#9299a3] hover:text-[#f5f5f3]"
                }`}
              >
                01 Vecta
              </button>
              <div className="relative h-[2px] w-28 bg-[oklch(1_0_0/0.14)]">
                <div
                  ref={progressRef}
                  className="h-full origin-left bg-[#f5f5f3]"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <button
                type="button"
                onClick={() => jumpToProject("patawi")}
                className={`min-h-[44px] px-1 text-[13px] font-medium transition-colors duration-[240ms] ${
                  activeProject === "patawi"
                    ? "text-[#f5f5f3]"
                    : "text-[#9299a3] hover:text-[#f5f5f3]"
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
            {/* Slide 1: Vecta */}
            <article className="relative flex h-full w-[100vw] shrink-0 items-center overflow-hidden pt-32 pb-16">
              <span
                data-vecta-word
                aria-hidden="true"
                className="ambient-word right-[3vw] bottom-12 text-[oklch(1_0_0/0.028)] will-change-transform"
              >
                VECTA
              </span>
              <div
                data-vecta-stage
                className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-12 px-14 will-change-transform"
              >
                <div className="col-span-6">
                  <div className="flex flex-wrap items-center gap-x-3 text-[13px] text-[#c8cdd4]">
                    <span>{vectaCaseStudy.category}</span>
                    <span aria-hidden="true" className="text-[#9299a3]">
                      /
                    </span>
                    <span className="font-mono">{vectaCaseStudy.version}</span>
                  </div>

                  <h3 className="display-project mt-3 text-[#f5f5f3]">
                    {vectaCaseStudy.title}
                  </h3>

                  <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.64] text-[#9299a3] text-pretty">
                    {vectaCaseStudy.tagline}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[oklch(1_0_0/0.1)] pt-5">
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">Taxonomy</dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        <CountUpNumber value={23} /> domains ·{" "}
                        <CountUpNumber value={917} /> skills ·{" "}
                        <CountUpNumber value={238} /> roles
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">
                        Native Scrapers
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        <CountUpNumber value={6} /> Rust portals (+ Python)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">
                        Latest Release
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        v0.5.2 · Nov 27, 2026
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">License</dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        MIT · Solo GitHub contributor
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-5 py-1">
                    <span data-magnetic>
                      <TransitionLink
                        href="/projects/vecta"
                        transitionLabel="Vecta"
                        className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#dce0e6]"
                      >
                        <span>Read Vecta Case Study</span>
                        <ArrowRight
                          className="btn-arrow h-4 w-4"
                          strokeWidth={2}
                          absoluteStrokeWidth
                          aria-hidden="true"
                        />
                      </TransitionLink>
                    </span>
                    <a
                      href={vectaCaseStudy.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-press editorial-sweep min-h-[48px] px-1 text-[15px] font-medium text-[#f5f5f3] hover:text-[#c8cdd4]"
                    >
                      <RollingText label="GitHub Repository" accentClass="text-[#c8cdd4]" />
                      <ArrowUpRight
                        className="btn-arrow-up h-4 w-4"
                        strokeWidth={1.75}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                <div className="col-span-6">
                  <VectaArchitectureDiagram />
                </div>
              </div>
            </article>

            {/* Slide 2: Patawi BrewSpace (Dedicated Dwell Buffer Phase 3) */}
            <article className="relative flex h-full w-[100vw] shrink-0 items-center overflow-hidden pt-32 pb-16">
              <span
                data-patawi-word
                aria-hidden="true"
                className="ambient-word right-[3vw] bottom-12 text-[oklch(1_0_0/0.028)] will-change-transform"
              >
                PATAWI
              </span>
              <div
                data-patawi-stage
                className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-12 px-14 will-change-transform"
              >
                <div className="col-span-7">
                  <PatawiGalleryStage />
                </div>

                <div className="col-span-5">
                  <div className="flex flex-wrap items-center gap-x-3 text-[13px] text-[#c8cdd4]">
                    <span>{patawiCaseStudy.category}</span>
                  </div>

                  <h3 className="display-project mt-3 text-[#f5f5f3]">
                    {patawiCaseStudy.title}
                  </h3>

                  <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.64] text-[#9299a3] text-pretty">
                    {patawiCaseStudy.tagline}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[oklch(1_0_0/0.1)] pt-5">
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">Live Catalog</dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        <CountUpNumber value={14} /> SKUs ·{" "}
                        <CountUpNumber value={3} /> categories
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">Architecture</dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        Customer SPA + /admin
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">Stack</dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        Next.js 16 · React 19 · Supabase
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#9299a3]">
                        Contributions
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                        <CountUpNumber value={26} /> commits (solo)
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-5 py-1">
                    <span data-magnetic>
                      <TransitionLink
                        href="/projects/patawi-brewspace"
                        transitionLabel="Patawi BrewSpace"
                        className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#dce0e6]"
                      >
                        <span>Read Patawi Case Study</span>
                        <ArrowRight
                          className="btn-arrow h-4 w-4"
                          strokeWidth={2}
                          absoluteStrokeWidth
                          aria-hidden="true"
                        />
                      </TransitionLink>
                    </span>
                    <a
                      href={patawiCaseStudy.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-press editorial-sweep min-h-[48px] px-1 text-[15px] font-medium text-[#f5f5f3] hover:text-[#c8cdd4]"
                    >
                      <RollingText label="Live App" accentClass="text-[#c8cdd4]" />
                      <ArrowUpRight
                        className="btn-arrow-up h-4 w-4"
                        strokeWidth={1.75}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Quiet Bottom Exhibition Bar */}
          <div className="absolute left-0 right-0 bottom-5 z-20 mx-auto max-w-[1440px] px-14">
            <div className="flex items-center justify-between border-t border-[oklch(1_0_0/0.08)] pt-3.5 text-[12px]">
              <span className="text-[#c8cdd4]">{phaseLabel}</span>
              <div className="flex items-center gap-4">
                <div className="relative h-px w-32 bg-[oklch(1_0_0/0.14)]">
                  <div
                    ref={phaseBarRef}
                    className="h-full origin-left bg-[#f5f5f3]"
                    style={{ transform: "scaleX(0.03)" }}
                  />
                </div>
                <span className="text-[#9299a3]">
                  {phase === "patawi-dwell"
                    ? "Continue scrolling to Expertise"
                    : "Scroll to shift"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile, Tablet & Desktop Reduced-Motion Full-Parity Vertical Fallback */}
      <div className="lg:hidden motion-reduce:block">
        <div className="px-5 pt-16 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-[1440px] border-b border-[oklch(1_0_0/0.1)] pb-6">
            <h2 className="display-chapter text-[#f5f5f3]">
              Selected{" "}
              <span className="serif-soul text-[1.12em] text-[#c8cdd4]">
                Works
              </span>
            </h2>
          </div>
        </div>

        <article className="px-5 py-16 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#c8cdd4]">
                {vectaCaseStudy.category} / {vectaCaseStudy.version}
              </p>
              <h3 className="display-project mt-3 text-[#f5f5f3]">
                {vectaCaseStudy.title}
              </h3>
              <p className="mt-4 text-[16px] leading-relaxed text-[#9299a3] text-pretty">
                {vectaCaseStudy.tagline}
              </p>
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[oklch(1_0_0/0.1)] pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] text-[#9299a3]">Taxonomy</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    23 domains · 917 skills · 238 roles
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#9299a3]">Native Scrapers</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    6 Rust portals (+ Python)
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#9299a3]">Latest Release</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    v0.5.2 · Nov 27, 2026
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#9299a3]">License</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    MIT · Solo GitHub contributor
                  </dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <TransitionLink
                  href="/projects/vecta"
                  transitionLabel="Vecta"
                  className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a]"
                >
                  <span>Read Vecta Case Study</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
                </TransitionLink>
                <a
                  href={vectaCaseStudy.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-1.5 text-[15px] font-medium text-[#c8cdd4] underline underline-offset-4"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <VectaArchitectureDiagram />
            </div>
          </div>
        </article>

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="h-px w-full bg-[oklch(1_0_0/0.09)]" />
        </div>

        <article className="px-5 pt-16 pb-20 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#c8cdd4]">
                {patawiCaseStudy.category}
              </p>
              <h3 className="display-project mt-3 text-[#f5f5f3]">
                {patawiCaseStudy.title}
              </h3>
              <p className="mt-4 text-[16px] leading-relaxed text-[#9299a3] text-pretty">
                {patawiCaseStudy.tagline}
              </p>
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[oklch(1_0_0/0.1)] pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] text-[#9299a3]">Live Catalog</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    14 SKUs · 3 categories
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#9299a3]">Architecture</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    Customer SPA + /admin
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#9299a3]">Stack</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    Next.js 16 · React 19 · Supabase
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#9299a3]">Contributions</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#f5f5f3]">
                    26 commits (solo)
                  </dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <TransitionLink
                  href="/projects/patawi-brewspace"
                  transitionLabel="Patawi BrewSpace"
                  className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a]"
                >
                  <span>Read Patawi Case Study</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
                </TransitionLink>
                <a
                  href={patawiCaseStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-1.5 text-[15px] font-medium text-[#c8cdd4] underline underline-offset-4"
                >
                  <span>Live App</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} absoluteStrokeWidth aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <PatawiGalleryStage />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
