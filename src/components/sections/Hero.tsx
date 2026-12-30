"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroGraphic } from "@/components/graphics/HeroGraphic";
import { DURATION, EASE, STAGGER, setMotionState } from "@/lib/motion-config";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bridgeLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: EASE.reveal },
        onStart: () => setMotionState(section, "entering"),
        onComplete: () => setMotionState(section, "resting"),
      });

      // Step 2: Graphic fragments enter from distinct directions
      tl.from(
        section.querySelectorAll('[data-hg="frame"], [data-hg="axis-v"], [data-hg="axis-h"]'),
        { opacity: 0, scale: 0.94, transformOrigin: "center center", duration: 0.75, stagger: 0.06, clearProps: "transform,opacity" },
        0.05
      )
        .from(
          section.querySelectorAll('[data-hg="panel-dark"], [data-hg="strip-paper"]'),
          { x: -34, opacity: 0, duration: 0.85, stagger: 0.08, clearProps: "transform,opacity" },
          0.14
        )
        // Step 3: Large typography reveals through masking
        .from(
          section.querySelectorAll("[data-hero-mask]"),
          { yPercent: 112, duration: DURATION.transition, stagger: STAGGER.major, ease: EASE.reveal, clearProps: "transform" },
          0.2
        )
        // Step 4: Name and descriptor enter independently
        .from(
          section.querySelectorAll("[data-hero-id-left]"),
          { x: -24, opacity: 0, duration: DURATION.support, clearProps: "transform,opacity" },
          0.42
        )
        .from(
          section.querySelectorAll("[data-hero-id-right]"),
          { x: 24, opacity: 0, duration: DURATION.support, clearProps: "transform,opacity" },
          0.48
        )
        // Step 5: Supporting copy settles
        .from(
          section.querySelectorAll("[data-hero-support]"),
          { y: 18, opacity: 0, duration: DURATION.textReveal, ease: EASE.decel, clearProps: "transform,opacity" },
          0.62
        )
        // Step 6: CTAs and academic metadata appear
        .from(
          section.querySelectorAll("[data-hero-cta]"),
          { y: 16, opacity: 0, duration: 0.55, stagger: STAGGER.small, ease: EASE.decel, clearProps: "transform,opacity" },
          0.74
        )
        // Step 7: Abstract visual completes composition
        .from(
          section.querySelectorAll('[data-hg="quadrant"]'),
          { x: 32, y: -22, opacity: 0, duration: 0.85, clearProps: "transform,opacity" },
          0.52
        )
        .from(
          section.querySelectorAll('[data-hg="quarter-circle"], [data-hg="arc"], [data-hg="arc-solid"], [data-hg="anchor-dot"], [data-hg="label"]'),
          { scale: 0.92, opacity: 0, transformOrigin: "196px 258px", duration: 0.78, stagger: 0.055, clearProps: "transform,opacity" },
          0.66
        );

      // T1 Bridge (Hero -> About): vertical Forest Green construction line grows downward on scroll
      if (bridgeLineRef.current) {
        gsap.fromTo(
          bridgeLineRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "bottom 96%",
              end: "bottom 38%",
              scrub: 0.7,
            },
          }
        );
      }
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setMotionState(section, "resting");
      if (bridgeLineRef.current) {
        gsap.set(bridgeLineRef.current, { scaleY: 1 });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-surface="light"
      data-motion-state="initial"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[var(--surface-milky)] pt-24 pb-8 sm:pt-24 md:pb-10"
    >
      <Container className="my-auto">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--rule-light)] pb-4">
              <p
                data-hero-id-left
                className="text-sm font-semibold tracking-[0.01em] text-[var(--ink-primary)]"
              >
                {PROFILE.name}
              </p>
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-[var(--rule-light-strong)] sm:inline-block"
              />
              <p
                data-hero-id-right
                className="type-meta text-[var(--ink-forest-light)]"
              >
                {PROFILE.role}
              </p>
            </div>

            <h1 className="type-hero text-[var(--ink-primary)]">
              <span className="mask-line">
                <span data-hero-mask>{PROFILE.taglineLines[0]}</span>
              </span>
              <span className="mask-line mt-1">
                <span
                  data-hero-mask
                  className="editorial-detail-trigger italic text-[var(--accent-forest)]"
                >
                  {PROFILE.taglineLines[1]}
                </span>
              </span>
            </h1>

            <p
              data-hero-support
              className="type-body mt-6 max-w-[46ch] text-[var(--ink-muted)]"
            >
              {PROFILE.heroSupport}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span data-hero-cta>
                <Button href="#projects" variant="primary" magnetic>
                  Explore My Work
                </Button>
              </span>
              <span data-hero-cta>
                <Button href="#contact" variant="secondary" magnetic>
                  Get in Touch
                </Button>
              </span>
            </div>

            <dl
              data-hero-cta
              className="mt-8 grid max-w-[540px] grid-cols-1 gap-4 border-t border-[var(--rule-light)] pt-4 text-xs sm:grid-cols-3"
            >
              <div>
                <dt className="font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Program
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink-primary)]">
                  {PROFILE.academic.program}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  University
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink-primary)]">
                  {PROFILE.academic.university}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Concentration
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink-primary)]">
                  {PROFILE.academic.concentration}
                </dd>
              </div>
            </dl>
          </div>

          {/* Architectural Visual Composition Column */}
          <div className="lg:col-span-5">
            <HeroGraphic />
          </div>
        </div>
      </Container>

      {/* Bottom Narrative Cue & T1 Bridge Line into About */}
      <Container className="mt-6 lg:mt-8">
        <div className="flex items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--ink-muted)]">
            {PROFILE.themes.map((theme, idx) => (
              <span key={theme} className="inline-flex items-center gap-4">
                <span>{theme}</span>
                {idx < PROFILE.themes.length - 1 && (
                  <span aria-hidden="true" className="text-[var(--ink-forest-light)]">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <a
            href="#about"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:text-[var(--ink-forest-light)]"
          >
            <span>Scroll</span>
            <ArrowDown aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5" />
          </a>
        </div>
      </Container>

      {/* T1 Visual Assembly -> Editorial Expansion connector */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-[clamp(1.25rem,4vw,4rem)] z-[1] h-14 w-[1.5px] overflow-hidden md:left-1/2 md:-translate-x-1/2"
      >
        <div ref={bridgeLineRef} className="h-full w-full bg-[var(--accent-forest)]" />
      </div>
    </section>
  );
}
