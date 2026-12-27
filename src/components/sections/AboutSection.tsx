"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CornerMarks } from "@/components/ui/CornerMarks";

gsap.registerPlugin(ScrollTrigger);

function StageGlyph({
  step,
  active,
}: {
  step: string;
  active: boolean;
}) {
  const stroke = active ? "#1c5e4e" : "#444c47";
  const cls = "h-7 w-7 shrink-0 transition-opacity duration-[260ms]";

  switch (step) {
    case "01":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="14" cy="14" r="3" fill={stroke} />
        </svg>
      );
    case "02":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke={stroke} strokeWidth="1.5" />
          <path d="M14 6.5V21.5M6.5 14H21.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="18.2" cy="9.8" r="2" fill={stroke} />
        </svg>
      );
    case "03":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <rect x="4.5" y="7" width="13" height="13" stroke={stroke} strokeWidth="1.5" />
          <rect x="10.5" y="10" width="13" height="13" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "04":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <path d="M5 19L14 23.5L23 19V9L14 4.5L5 9V19Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M5 9L14 13.5L23 9M14 13.5V23.5" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <circle cx="14" cy="14" r="4" fill={stroke} />
          <circle cx="14" cy="14" r="8" stroke={stroke} strokeWidth="1.35" opacity="0.7" />
          <circle cx="14" cy="14" r="11.5" stroke={stroke} strokeWidth="1.2" opacity="0.38" />
        </svg>
      );
  }
}

export function AboutSection() {
  const { scrollToY } = useSmoothScroll();
  const [activeStage, setActiveStage] = useState(0);
  const trackOuterRef = useRef<HTMLDivElement>(null);
  const trackInnerRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = trackOuterRef.current;
    const inner = trackInnerRef.current;
    if (!outer || !inner) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getTravel = () => {
          const parent = inner.parentElement;
          if (!parent) return 0;
          const cs = window.getComputedStyle(parent);
          const pad =
            parseFloat(cs.paddingLeft || "0") +
            parseFloat(cs.paddingRight || "0");
          return Math.max(0, inner.scrollWidth - (parent.clientWidth - pad));
        };

        const tween = gsap.to(inner, {
          x: () => -getTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: outer,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const nextIdx = Math.min(
                profile.philosophy.length - 1,
                Math.floor(p * profile.philosophy.length),
              );
              setActiveStage(nextIdx);
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${p})`;
              }
            },
          },
        });

        return () => {
          tween.kill();
        };
      },
    );

    return () => mm.revert();
  }, []);

  const currentStage = profile.philosophy[activeStage] ?? profile.philosophy[0];
  const leadWords = profile.aboutParagraphs[0].split(" ");

  function jumpToStage(index: number) {
    const outer = trackOuterRef.current;
    if (!outer) return;
    const totalScrollable = outer.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const count = profile.philosophy.length;
    const targetFraction =
      count <= 1
        ? 0
        : index === 0
          ? 0
          : index === count - 1
            ? 1
            : (index + 0.5) / count;
    const targetY =
      outer.getBoundingClientRect().top +
      window.scrollY +
      totalScrollable * targetFraction;
    scrollToY(targetY, 0.9);
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="surface-silver sheet-elevated relative z-10 overflow-x-clip"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word left-[-2vw] top-20 text-[rgba(16,19,18,0.035)]"
      >
        ABOUT
      </span>

      {/* Top vertical essay */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-24 pb-16 sm:px-8 sm:pt-32 lg:px-14 lg:pt-36 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div data-motion="drift-left" className="lg:col-span-4">
            <h2 id="about-heading" className="display-chapter text-[#101312]">
              <span className="line-mask">
                <span data-split-line className="inline-block">
                  About &amp;
                </span>
              </span>
              <span className="line-mask">
                <span
                  data-split-line
                  className="serif-soul inline-block text-[1.12em] text-[#1c5e4e]"
                >
                  Exploration
                </span>
              </span>
            </h2>
            <div
              data-draw-rule
              className="mt-6 h-px w-20 bg-[#1c5e4e]"
              aria-hidden="true"
            />
            <p className="mt-5 text-[15px] leading-relaxed text-[#444c47]">
              {profile.degree} · {profile.concentration}
              <br />
              {profile.university}
            </p>

            <SpotlightCard
              as="div"
              tone="light"
              className="mt-7 rounded-[14px] border border-[rgba(16,19,18,0.12)] bg-[#f8f9f5] px-5 py-1 text-[13.5px]"
            >
              <dl className="relative z-10 divide-y divide-[rgba(16,19,18,0.1)]">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#444c47]">Base</dt>
                  <dd className="font-medium text-[#101312]">{profile.city}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#444c47]">Track</dt>
                  <dd className="font-medium text-[#101312]">{profile.concentration}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#444c47]">Focus</dt>
                  <dd className="font-medium text-[#101312]">Software &amp; Product</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#444c47]">Approach</dt>
                  <dd className="font-medium text-[#1c5e4e]">Evidence-first</dd>
                </div>
              </dl>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-8 space-y-6 max-w-[65ch]">
            <p
              data-read-illuminate
              className="text-xl leading-[1.55] font-medium tracking-[-0.015em] text-[#101312] sm:text-[23px]"
            >
              {leadWords.map((word, index) => (
                <span key={`${word}-${index}`} data-read-word>
                  {word}
                  {index < leadWords.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            {profile.aboutParagraphs.slice(1).map((paragraph, index) => (
              <p
                key={index}
                data-motion={index % 2 === 0 ? "drift-right" : "drift-left"}
                className="text-[16px] leading-[1.7] text-[#444c47] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop: Sticky Editorial Horizontal Monograph Story (01 Curious -> 05 Grow) */}
      <div
        ref={trackOuterRef}
        className="hidden lg:block relative h-[280vh] border-t border-[rgba(16,19,18,0.12)]"
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-6 xl:pb-10">
          <CornerMarks tone="light" insetClass="inset-x-6 top-20 bottom-6" />
          <div className="mx-auto w-full max-w-[1440px] px-14 flex flex-col justify-between flex-1">
            {/* Purposeful Masthead Row */}
            <div className="flex items-end justify-between gap-8 pb-6">
              <div>
                <p className="font-mono text-[12.5px] font-medium tabular-nums text-[#1c5e4e]">
                  {currentStage.step} / 05
                </p>
                <div className="mt-1 flex items-baseline gap-4">
                  <p className="text-[40px] leading-none font-bold tracking-[-0.03em] text-[#101312]">
                    {currentStage.label}
                  </p>
                  <p className="serif-soul text-[26px] leading-none text-[#1c5e4e]/85">
                    How curiosity turns into working systems.
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-1.5 rounded-[10px] bg-[rgba(16,19,18,0.05)] p-1"
                role="group"
                aria-label="Jump to philosophy stage"
              >
                {profile.philosophy.map((stage, idx) => {
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => jumpToStage(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={`btn-press inline-flex min-h-[34px] items-center gap-1.5 rounded-[7px] px-3 text-[12.5px] transition-colors duration-[160ms] ${
                        isActive
                          ? "bg-[#101312] font-semibold text-[#eef0ec]"
                          : "font-mono text-[#444c47] hover:bg-[rgba(16,19,18,0.06)] hover:text-[#101312]"
                      }`}
                    >
                      <span className="font-mono tabular-nums">{stage.step}</span>
                      {isActive && (
                        <span className="font-sans text-[12px] font-medium">
                          {stage.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Segmented Scroll Progress Rail */}
            <div className="relative h-[2px] w-full bg-[rgba(16,19,18,0.12)] mb-8">
              <div
                ref={progressFillRef}
                className="h-full origin-left bg-[#1c5e4e]"
                style={{ transform: "scaleX(0)" }}
              />
              <div className="pointer-events-none absolute inset-0 flex justify-between" aria-hidden="true">
                {profile.philosophy.map((stage, idx) => (
                  <span
                    key={stage.step}
                    className={`-mt-[2px] h-[6px] w-[6px] rounded-full transition-colors duration-[220ms] ${
                      idx <= activeStage ? "bg-[#1c5e4e]" : "bg-[rgba(16,19,18,0.22)]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Horizontal Monograph Plates */}
            <div className="flex-1 flex items-center">
              <div
                ref={trackInnerRef}
                className="flex items-stretch gap-7 will-change-transform"
              >
                {profile.philosophy.map((stage, idx) => {
                  const isCurrent = idx === activeStage;
                  return (
                    <article
                      key={stage.step}
                      className={`relative flex w-[44vw] max-w-[600px] min-h-[380px] xl:min-h-[430px] shrink-0 flex-col justify-between overflow-hidden rounded-[14px] border transition-[background-color,border-color,opacity,transform] duration-[280ms] ease-out ${
                        isCurrent
                          ? "bg-[#f9faf7] text-[#101312] border-[#101312] opacity-100 scale-100"
                          : "bg-[#e5e9e2] text-[#101312] border-[rgba(16,19,18,0.13)] opacity-70 scale-[0.98]"
                      }`}
                    >
                      {/* Top crisp active indicator */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 top-0 h-[3px] origin-left bg-[#1c5e4e] transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isCurrent ? "scale-x-100" : "scale-x-0"
                        }`}
                      />

                      {/* Giant monumental italic serif numeral watermark */}
                      <span
                        aria-hidden="true"
                        className={`serif-soul pointer-events-none select-none absolute right-6 top-4 text-[148px] leading-[0.82] transition-colors duration-[280ms] ${
                          isCurrent
                            ? "text-[rgba(28,94,78,0.11)]"
                            : "text-[rgba(16,19,18,0.055)]"
                        }`}
                      >
                        {stage.step}
                      </span>

                      <div className="relative z-10 flex flex-col justify-between flex-1 p-9">
                        <div className="flex items-center gap-3.5">
                          <StageGlyph step={stage.step} active={isCurrent} />
                          <span
                            className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] ${
                              isCurrent ? "text-[#1c5e4e]" : "text-[#444c47]"
                            }`}
                          >
                            Stage {stage.step}
                          </span>
                        </div>

                        <div className="mt-10 max-w-[40ch]">
                          <h3 className="text-[42px] leading-[1.02] font-bold tracking-[-0.03em] text-[#101312]">
                            {stage.label}
                          </h3>
                          <p className="mt-4 text-[17.5px] leading-[1.58] text-[#444c47]">
                            {stage.note}
                          </p>
                        </div>
                      </div>

                      {/* Grounded verified proof band */}
                      <div
                        className={`relative z-10 border-t px-9 py-5 transition-colors duration-[260ms] ${
                          isCurrent
                            ? "border-[rgba(16,19,18,0.12)] bg-[#eef1eb]"
                            : "border-[rgba(16,19,18,0.09)] bg-[rgba(16,19,18,0.025)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1c5e4e]">
                            In Practice
                          </span>
                          <span className="font-mono text-[11.5px] text-[#444c47]">
                            {stage.anchor}
                          </span>
                        </div>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#2f3632]">
                          {stage.practice}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Subtle footer status line balancing viewport height */}
            <div className="flex items-center justify-between pt-6 border-t border-[rgba(16,19,18,0.1)] text-[13px] text-[#444c47]">
              <span className="font-mono text-[12px] tabular-nums">
                Active · {currentStage.anchor}
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-[#1c5e4e]">
                <span>
                  {activeStage < profile.philosophy.length - 1
                    ? "Keep scrolling to advance"
                    : "End of workflow — continuing to Works"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet clean vertical fallback with full In Practice proof */}
      <div className="lg:hidden border-t border-[rgba(16,19,18,0.14)] px-5 py-16 sm:px-8">
        <ol className="divide-y divide-[rgba(16,19,18,0.14)]">
          {profile.philosophy.map((stage) => (
            <li key={stage.step} className="grid grid-cols-[44px_1fr] gap-4 py-7">
              <div className="pt-1 flex flex-col items-start gap-2.5">
                <span className="font-mono text-[13px] font-semibold tabular-nums text-[#1c5e4e]">
                  {stage.step}
                </span>
                <StageGlyph step={stage.step} active />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#101312]">
                  {stage.label}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#444c47]">
                  {stage.note}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#2f3632]">
                  <span className="font-semibold text-[#1c5e4e]">In practice: </span>
                  {stage.practice}
                </p>
                <p className="mt-1.5 font-mono text-[11.5px] text-[#444c47]">
                  {stage.anchor}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
