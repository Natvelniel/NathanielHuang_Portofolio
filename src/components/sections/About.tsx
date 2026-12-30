"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { DURATION, EASE, SCROLL, STAGGER, setMotionState } from "@/lib/motion-config";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const anchorWordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: SCROLL.enter,
          once: true,
        },
        onStart: () => setMotionState(section, "entering"),
        onComplete: () => setMotionState(section, "resting"),
      });

      // Step 1: Large editorial phrase masked left-to-right
      tl.fromTo(
        section.querySelector("[data-about-statement]"),
        { clipPath: "inset(0% 100% 0% 0%)", x: -16 },
        { clipPath: "inset(0% 0% 0% 0%)", x: 0, duration: DURATION.transition, ease: EASE.reveal, clearProps: "clipPath,transform" },
        0
      )
        // Step 2: Supporting prose enters upward independently
        .from(
          section.querySelectorAll("[data-about-paragraph]"),
          { y: 26, opacity: 0, duration: DURATION.support, stagger: STAGGER.major, ease: EASE.decel, clearProps: "transform,opacity" },
          0.22
        )
        // Step 3: Academic metadata enters from right
        .from(
          section.querySelector("[data-about-meta]"),
          { x: 34, opacity: 0, duration: DURATION.support, ease: EASE.decel, clearProps: "transform,opacity" },
          0.32
        )
        // Step 4: Decorative architectural element shifts into alignment
        .from(
          section.querySelector("[data-about-accent]"),
          { scaleX: 0, transformOrigin: "left center", duration: 0.9, ease: EASE.control, clearProps: "transform" },
          0.18
        );

      // T2 Bridge (About -> Skills): Typography transformation word gliding toward Skills
      if (anchorWordRef.current) {
        gsap.fromTo(
          anchorWordRef.current,
          { xPercent: -6, scale: 0.94, opacity: 0.16 },
          {
            xPercent: 8,
            scale: 1.05,
            opacity: 0.32,
            ease: "none",
            scrollTrigger: {
              trigger: anchorWordRef.current,
              start: "top 95%",
              end: "bottom 15%",
              scrub: 0.8,
            },
          }
        );
      }
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setMotionState(section, "resting");
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-surface="light"
      data-motion-state="initial"
      className="relative overflow-x-clip bg-[var(--surface-milky)] pt-[var(--section-space-lg)] pb-12"
    >
      <Container>
        <div className="mb-10 flex items-center gap-4">
          <span className="type-meta text-[var(--ink-forest-light)]">01 / About</span>
          <div
            data-about-accent
            aria-hidden="true"
            className="h-px flex-1 max-w-[200px] bg-[var(--accent-forest)]"
          />
        </div>

        {/* Two-part asymmetric editorial composition */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-9">
            <h2
              data-about-statement
              className="type-statement max-w-[22ch] text-[var(--ink-primary)]"
            >
              {PROFILE.about.statementPrefix}{" "}
              <span className="italic text-[var(--accent-forest)]">
                {PROFILE.about.statementAccent}
              </span>{" "}
              {PROFILE.about.statementSuffix}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-5">
            <div className="space-y-6">
              {PROFILE.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  data-about-paragraph
                  className="type-body max-w-[54ch] text-[var(--ink-muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote
              data-about-paragraph
              className="mt-10 border-t border-[var(--rule-light)] pt-6 font-display text-2xl italic leading-snug text-[var(--ink-primary)] sm:text-[1.75rem]"
            >
              {PROFILE.about.highlight}
            </blockquote>
          </div>

          {/* Independent Academic Metadata Ledger */}
          <aside
            data-about-meta
            className="flex flex-col justify-between gap-6 border-t border-[var(--rule-light)] pt-6 lg:col-span-3 lg:col-start-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <div>
              <p className="type-meta text-[var(--ink-muted)]">Academic Foundation</p>
              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                    Field of Study
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--ink-primary)]">
                    {PROFILE.academic.program}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                    Institution
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--ink-primary)]">
                    {PROFILE.academic.university}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                    Concentration
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--ink-forest-light)]">
                    {PROFILE.academic.concentration}
                  </dd>
                </div>
              </dl>
            </div>

            <div aria-hidden="true" className="hidden lg:block">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 border border-[var(--accent-forest)]/60" />
                <span className="h-8 w-8 rounded-tr-[16px] bg-[var(--accent-forest)]" />
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {/* T2 Transition: Typography Transformation anchor into Capabilities */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-16 overflow-hidden select-none sm:mt-24"
      >
        <div
          ref={anchorWordRef}
          className="font-display text-[clamp(4rem,13vw,12rem)] leading-[0.86] tracking-[-0.03em] text-[var(--ink-primary)]/18 whitespace-nowrap"
        >
          Systems &amp; Capabilities
        </div>
      </div>
    </section>
  );
}
