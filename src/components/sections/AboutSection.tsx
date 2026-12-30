"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

function StageSchematic({ step }: { step: string }) {
  switch (step) {
    case "01":
      return (
        <svg viewBox="0 0 220 220" className="h-44 w-44" fill="none" aria-hidden="true">
          <circle cx="110" cy="110" r="82" stroke="oklch(1 0 0 / 0.1)" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="110" cy="110" r="54" stroke="#c8cdd4" strokeWidth="1.2" className="blueprint-stroke" />
          <circle cx="110" cy="110" r="22" stroke="#f5f5f3" strokeWidth="1.4" className="blueprint-stroke" style={{ transitionDelay: "140ms" }} />
          <line x1="110" y1="18" x2="110" y2="202" stroke="oklch(1 0 0 / 0.18)" strokeWidth="1" className="blueprint-stroke" style={{ transitionDelay: "180ms" }} />
          <line x1="18" y1="110" x2="202" y2="110" stroke="oklch(1 0 0 / 0.18)" strokeWidth="1" className="blueprint-stroke" style={{ transitionDelay: "220ms" }} />
          <circle cx="110" cy="110" r="3.5" fill="#f5f5f3" />
        </svg>
      );
    case "02":
      return (
        <svg viewBox="0 0 220 220" className="h-44 w-44" fill="none" aria-hidden="true">
          <circle cx="110" cy="110" r="80" stroke="oklch(1 0 0 / 0.1)" strokeWidth="1" />
          <polygon points="110,28 182,82 154,174 66,174 38,82" stroke="#c8cdd4" strokeWidth="1.2" className="blueprint-stroke" />
          <path d="M110 110 L110 28 M110 110 L182 82 M110 110 L154 174 M110 110 L66 174 M110 110 L38 82" stroke="oklch(1 0 0 / 0.22)" strokeWidth="1" className="blueprint-stroke" style={{ transitionDelay: "150ms" }} />
          <circle cx="110" cy="28" r="3.5" fill="#f5f5f3" />
          <circle cx="110" cy="110" r="5" stroke="#f5f5f3" strokeWidth="1.3" />
        </svg>
      );
    case "03":
      return (
        <svg viewBox="0 0 220 220" className="h-44 w-44" fill="none" aria-hidden="true">
          <polygon points="110,30 184,70 110,110 36,70" stroke="#f5f5f3" strokeWidth="1.3" className="blueprint-stroke" />
          <polygon points="110,70 184,110 110,150 36,110" stroke="#c8cdd4" strokeWidth="1.1" className="blueprint-stroke" style={{ transitionDelay: "140ms" }} />
          <polygon points="110,110 184,150 110,190 36,150" stroke="oklch(1 0 0 / 0.26)" strokeWidth="1" className="blueprint-stroke" style={{ transitionDelay: "260ms" }} />
          <circle cx="110" cy="110" r="3.5" fill="#f5f5f3" />
        </svg>
      );
    case "04":
      return (
        <svg viewBox="0 0 220 220" className="h-44 w-44" fill="none" aria-hidden="true">
          <rect x="34" y="34" width="152" height="152" rx="8" stroke="oklch(1 0 0 / 0.14)" strokeWidth="1" />
          <rect x="52" y="52" width="50" height="50" rx="6" stroke="#c8cdd4" strokeWidth="1.2" className="blueprint-stroke" />
          <rect x="118" y="52" width="50" height="50" rx="6" stroke="#f5f5f3" strokeWidth="1.4" className="blueprint-stroke" style={{ transitionDelay: "120ms" }} />
          <rect x="52" y="118" width="50" height="50" rx="6" stroke="#f5f5f3" strokeWidth="1.2" className="blueprint-stroke" style={{ transitionDelay: "200ms" }} />
          <rect x="118" y="118" width="50" height="50" rx="6" stroke="#c8cdd4" strokeWidth="1.1" className="blueprint-stroke" style={{ transitionDelay: "280ms" }} />
          <path d="M102 77 L118 77 M77 102 L77 118 M143 102 L143 118 M102 143 L118 143" stroke="#f5f5f3" strokeWidth="1.3" className="blueprint-stroke" style={{ transitionDelay: "320ms" }} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 220" className="h-44 w-44" fill="none" aria-hidden="true">
          <line x1="28" y1="184" x2="192" y2="184" stroke="oklch(1 0 0 / 0.18)" strokeWidth="1" />
          <line x1="28" y1="36" x2="28" y2="184" stroke="oklch(1 0 0 / 0.18)" strokeWidth="1" />
          <path d="M36 176 C 72 172, 102 146, 130 104 C 150 74, 168 52, 188 38" stroke="#f5f5f3" strokeWidth="1.5" className="blueprint-stroke" />
          <circle cx="130" cy="104" r="3" fill="#c8cdd4" />
          <circle cx="188" cy="38" r="4" fill="#f5f5f3" />
        </svg>
      );
  }
}

export function AboutSection() {
  const { scrollToY } = useSmoothScroll();
  const stageTrackRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<Array<HTMLDivElement | null>>([]);
  const prevIdxRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = stageTrackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const plates = plateRefs.current.filter(
          (el): el is HTMLDivElement => Boolean(el),
        );
        if (plates.length !== profile.philosophy.length) return;

        plates.forEach((plate, i) => {
          gsap.set(plate, {
            opacity: i === 0 ? 1 : 0,
            y: i === 0 ? 0 : 48,
            scale: i === 0 ? 1 : 0.945,
            rotateX: i === 0 ? 0 : -5,
            transformPerspective: 1100,
          });
        });

        const count = plates.length;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const t = self.progress * count;
              const idx = Math.min(count - 1, Math.max(0, Math.floor(t + 0.2)));
              if (idx !== prevIdxRef.current) {
                prevIdxRef.current = idx;
                setActiveIndex(idx);
              }
            },
          },
        });

        for (let i = 0; i < count - 1; i++) {
          const shiftAt = i + 0.66;
          tl.to(
            plates[i],
            {
              opacity: 0,
              y: -40,
              scale: 0.935,
              rotateX: 5,
              duration: 0.3,
              ease: "power2.inOut",
            },
            shiftAt,
          ).to(
            plates[i + 1],
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              duration: 0.34,
              ease: "power3.out",
            },
            shiftAt + 0.08,
          );
        }

        tl.to({}, { duration: 0.9 }, count - 0.9);

        return () => {
          tl.kill();
        };
      },
    );

    return () => mm.revert();
  }, []);

  function jumpToStage(index: number) {
    const track = stageTrackRef.current;
    if (!track) return;
    const totalScrollable = track.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const count = profile.philosophy.length;
    const targetProgress =
      index === 0
        ? 0.04
        : index === count - 1
          ? 0.9
          : (index + 0.3) / count;
    const targetY =
      track.getBoundingClientRect().top +
      window.scrollY +
      totalScrollable * targetProgress;
    scrollToY(targetY, 1.25);
  }

  const leadWords = profile.aboutParagraphs[0].split(" ");
  const activeStage = profile.philosophy[activeIndex] ?? profile.philosophy[0];
  const fillFraction = (activeIndex + 1) / profile.philosophy.length;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 pt-28 pb-12 sm:pt-36 lg:pt-40"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word left-[-2vw] top-20 text-[oklch(1_0_0/0.028)]"
      >
        ABOUT
      </span>

      {/* Top Editorial Essay Band: flat typographic specs (no nested box) + word-spotlight lead */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-shift-band
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div data-shift-left className="lg:col-span-4">
            <h2 id="about-heading" className="display-chapter text-[#f5f5f3]">
              <span className="line-mask">
                <span className="inline-block">About &amp;</span>
              </span>
              <span className="line-mask">
                <span className="serif-soul inline-block text-[1.12em] text-[#c8cdd4]">
                  Exploration
                </span>
              </span>
            </h2>
            <div
              data-reveal-rule
              className="mt-6 h-px w-20 bg-[#c8cdd4]/65"
              aria-hidden="true"
            />
            <p className="mt-5 text-[15px] leading-relaxed text-[#9299a3]">
              {profile.degree} · {profile.concentration}
              <br />
              {profile.university}
            </p>

            {/* Clean hairline specification table directly on ground plane (zero nested box) */}
            <dl className="mt-8 divide-y divide-[oklch(1_0_0/0.09)] border-y border-[oklch(1_0_0/0.09)] text-[13.5px]">
              <div data-spec-row className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9299a3]">Base</dt>
                <dd className="font-medium text-[#f5f5f3]">{profile.city}</dd>
              </div>
              <div data-spec-row className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9299a3]">Track</dt>
                <dd className="font-medium text-[#f5f5f3]">
                  {profile.concentration}
                </dd>
              </div>
              <div data-spec-row className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9299a3]">Focus</dt>
                <dd className="font-medium text-[#f5f5f3]">
                  Software &amp; Product
                </dd>
              </div>
              <div data-spec-row className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9299a3]">Approach</dt>
                <dd className="font-medium text-[#c8cdd4]">Evidence-first</dd>
              </div>
            </dl>
          </div>

          <div
            data-shift-right
            className="lg:col-span-8 space-y-6 max-w-[65ch]"
          >
            <p
              data-spotlight-lead
              className="text-xl leading-[1.58] font-medium tracking-[-0.015em] text-[#f5f5f3] sm:text-[24px] text-pretty"
            >
              {leadWords.map((word, idx) => (
                <span
                  key={idx}
                  data-spotlight-word
                  className="inline-block mr-[0.26em] transition-opacity duration-[120ms]"
                >
                  {word}
                </span>
              ))}
            </p>

            {profile.aboutParagraphs.slice(1).map((paragraph, index) => (
              <p
                key={index}
                className="text-[16px] leading-[1.72] text-[#9299a3] sm:text-[17px] text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Pinned Philosophy Exhibition Stage (01 Curious -> 05 Grow) */}
      <div
        ref={stageTrackRef}
        className="hidden lg:block motion-reduce:hidden relative mt-28 h-[340vh]"
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pt-[92px] pb-8">
          {/* Giant subtle backdrop numeral */}
          <span
            aria-hidden="true"
            className="serif-soul pointer-events-none select-none absolute right-[4vw] top-1/2 -translate-y-1/2 text-[clamp(14rem,26vw,22rem)] leading-none text-[oklch(1_0_0/0.028)] transition-all duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            {activeStage.step}
          </span>

          {/* Quiet top stage rule */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[oklch(1_0_0/0.08)] px-14 pb-3.5 text-[12px] text-[#9299a3]">
            <span>Working Philosophy</span>
            <span className="font-mono tabular-nums text-[#c8cdd4]">
              {activeStage.step} / 05 · {activeStage.label}
            </span>
          </div>

          {/* Center Split */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center gap-14 px-14 py-6">
            {/* Left Anchored Narrative & 100% Synced Vertical Rail */}
            <div className="col-span-4 space-y-8">
              <div>
                <h3 className="text-4xl font-bold leading-[1.06] tracking-[-0.028em] text-[#f5f5f3]">
                  How curiosity turns into{" "}
                  <span className="serif-soul text-[1.12em] text-[#c8cdd4]">
                    working systems.
                  </span>
                </h3>
                <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[#9299a3] text-pretty">
                  Each stage shifts cleanly into focus, from framing an honest
                  question to shipping durable software and auditing tradeoffs.
                </p>
              </div>

              {/* 100% Synchronized Vertical Progress Rail */}
              <div className="relative pl-5">
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-px bg-[oklch(1_0_0/0.12)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[2px] -ml-[0.5px] origin-top bg-[#f5f5f3] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `scaleY(${fillFraction})` }}
                />

                <ol className="space-y-1.5">
                  {profile.philosophy.map((stage, idx) => {
                    const isCurrent = idx === activeIndex;
                    const isPast = idx < activeIndex;
                    return (
                      <li key={stage.step}>
                        <button
                          type="button"
                          onClick={() => jumpToStage(idx)}
                          aria-current={isCurrent ? "step" : undefined}
                          className={`group flex w-full min-h-[44px] items-center justify-between rounded-[8px] px-3.5 text-left transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCurrent
                              ? "bg-[oklch(1_0_0/0.075)] text-[#f5f5f3] translate-x-1"
                              : isPast
                                ? "text-[#c8cdd4]/80 hover:text-[#f5f5f3]"
                                : "text-[#9299a3] hover:text-[#f5f5f3] hover:translate-x-0.5"
                          }`}
                        >
                          <span className="inline-flex items-center gap-3 text-[13.5px] font-medium">
                            <span
                              className={`font-mono text-[12px] tabular-nums ${
                                isCurrent ? "text-[#f5f5f3]" : "text-[#9299a3]/75"
                              }`}
                            >
                              {stage.step}
                            </span>
                            <span>{stage.label}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Right Clean Elevated Architectural Stage Plate */}
            <div className="col-span-8">
              <div className="relative h-[420px] w-full" style={{ perspective: "1100px" }}>
                {profile.philosophy.map((stage, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <div
                      key={stage.step}
                      ref={(el) => {
                        plateRefs.current[idx] = el;
                      }}
                      data-active-stage={isCurrent ? "true" : "false"}
                      className={`absolute inset-0 will-change-transform ${
                        isCurrent ? "z-20 pointer-events-auto" : "z-10 pointer-events-none"
                      }`}
                    >
                      <SpotlightCard
                        as="article"
                        tone="elevated"
                        className="surface-elevated grid h-full grid-cols-12 overflow-hidden"
                      >
                        <div className="relative z-10 col-span-7 flex flex-col justify-between p-9">
                          <div>
                            <div className="flex items-center justify-between gap-4 border-b border-[oklch(1_0_0/0.09)] pb-4">
                              <span className="font-mono text-[12px] font-semibold tabular-nums text-[#f5f5f3]">
                                Stage {stage.step}
                              </span>
                              <span className="font-mono text-[12px] text-[#9299a3]">
                                {stage.anchor}
                              </span>
                            </div>

                            <h4 className="mt-7 text-[40px] font-bold leading-[1.04] tracking-[-0.03em] text-[#f5f5f3]">
                              {stage.label}
                            </h4>
                            <p className="mt-4 max-w-[38ch] text-[16.5px] leading-relaxed text-[#c8cdd4] text-pretty">
                              {stage.note}
                            </p>
                          </div>

                          <div className="border-t border-[oklch(1_0_0/0.09)] pt-5">
                            <p className="text-[12px] font-medium text-[#9299a3] mb-1">
                              In practice
                            </p>
                            <p className="text-[14px] leading-relaxed text-[#c8cdd4] text-pretty">
                              {stage.practice}
                            </p>
                          </div>
                        </div>

                        <div className="relative z-10 col-span-5 flex items-center justify-center border-l border-[oklch(1_0_0/0.08)] bg-[#0b0d10] p-8">
                          <StageSchematic step={stage.step} />
                        </div>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Stage Progress Ticks */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[oklch(1_0_0/0.08)] px-14 pt-3.5 text-[12px] text-[#9299a3]">
            <div className="flex items-center gap-2">
              {profile.philosophy.map((s, idx) => (
                <span
                  key={s.step}
                  className={`h-1 rounded-full transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === activeIndex
                      ? "w-10 bg-[#f5f5f3]"
                      : idx < activeIndex
                        ? "w-5 bg-[#c8cdd4]/55"
                        : "w-3 bg-[oklch(1_0_0/0.14)]"
                  }`}
                />
              ))}
            </div>
            <span>Scroll or select a stage</span>
          </div>
        </div>
      </div>

      {/* Mobile, Tablet & Desktop Reduced-Motion Full-Parity Vertical Fallback */}
      <div className="lg:hidden motion-reduce:block relative z-10 mx-auto mt-16 max-w-[1440px] border-t border-[oklch(1_0_0/0.09)] px-5 pt-14 pb-12 sm:px-8 lg:px-14">
        <div className="max-w-[46ch]">
          <p className="font-mono text-[12px] font-semibold tabular-nums text-[#c8cdd4]">
            01 Curious to 05 Grow
          </p>
          <h3 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]">
            How curiosity turns into{" "}
            <span className="serif-soul text-[1.12em] text-[#c8cdd4]">
              working systems.
            </span>
          </h3>
        </div>

        <ol className="mt-8 space-y-5">
          {profile.philosophy.map((stage) => (
            <li key={stage.step}>
              <article className="surface-elevated p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[oklch(1_0_0/0.09)] pb-3">
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-[#c8cdd4]">
                    Stage {stage.step} / 05
                  </span>
                  <span className="font-mono text-[12px] text-[#9299a3]">
                    {stage.anchor}
                  </span>
                </div>
                <h4 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-[#f5f5f3]">
                  {stage.label}
                </h4>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#c8cdd4] text-pretty">
                  {stage.note}
                </p>
                <p className="mt-4 border-t border-[oklch(1_0_0/0.08)] pt-3.5 text-[13.5px] leading-relaxed text-[#9299a3] text-pretty">
                  <span className="font-semibold text-[#f5f5f3]">
                    In practice:{" "}
                  </span>
                  {stage.practice}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
