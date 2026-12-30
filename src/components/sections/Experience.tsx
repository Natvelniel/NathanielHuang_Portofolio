"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { DURATION, EASE, SCROLL, setMotionState } from "@/lib/motion-config";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const axisLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Progressive vertical timeline line growth (PRD Section 6.5)
      if (axisLineRef.current) {
        gsap.fromTo(
          axisLineRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section.querySelector("[data-exp-timeline]"),
              start: "top 80%",
              end: "bottom 58%",
              scrub: 0.65,
              onEnter: () => setMotionState(section, "active"),
              onLeave: () => setMotionState(section, "resting"),
            },
          }
        );
      }

      const items = Array.from(section.querySelectorAll<HTMLElement>("[data-exp-item]"));
      items.forEach((item, index) => {
        const isEven = index % 2 === 0;
        const year = item.querySelector("[data-exp-year]");
        const content = item.querySelector("[data-exp-content]");
        const desc = item.querySelector("[data-exp-desc]");
        const dot = item.querySelector("[data-exp-dot]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: SCROLL.enterEarly,
            once: true,
          },
        });

        if (dot) {
          tl.from(dot, { scale: 0, duration: 0.35, ease: EASE.decel, clearProps: "transform" }, 0);
        }
        if (year) {
          tl.from(
            year,
            { x: isEven ? -32 : 32, opacity: 0, duration: DURATION.support, ease: EASE.reveal, clearProps: "transform,opacity" },
            0.05
          );
        }
        if (content) {
          tl.from(
            content,
            { x: isEven ? 28 : -28, opacity: 0, duration: DURATION.support, ease: EASE.decel, clearProps: "transform,opacity" },
            0.12
          );
        }
        if (desc) {
          tl.from(
            desc,
            { y: 14, opacity: 0, duration: DURATION.textReveal, ease: EASE.decel, clearProps: "transform,opacity" },
            0.24
          );
        }
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setMotionState(section, "resting");
      if (axisLineRef.current) {
        gsap.set(axisLineRef.current, { scaleY: 1 });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-surface="light"
      data-motion-state="initial"
      /* T4 Layered Slide & Overlap over bottom of Deep Charcoal Projects */
      className="relative z-10 -mt-8 overflow-x-clip rounded-t-[28px] bg-[var(--surface-milky)] pt-[var(--section-space-lg)] pb-0"
    >
      <Container>
        <div className="mb-16 max-w-[680px]">
          <p className="type-meta text-[var(--ink-forest-light)]">
            04 / Experience &amp; Involvement
          </p>
          <h2 className="type-section mt-4 text-[var(--ink-primary)]">
            Leadership &amp; Collaboration
          </h2>
          <p className="type-body mt-4 text-[var(--ink-muted)]">
            Organizational roles demonstrating committee coordination, supervision,
            and event facilitation alongside software development.
          </p>
        </div>

        {/* Chronological Axis Timeline */}
        <div data-exp-timeline className="relative mx-auto max-w-[1160px] pb-14">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px bg-[var(--rule-light-strong)] md:left-1/2 md:-translate-x-1/2"
          />
          {/* Progressive Forest Green growing axis */}
          <div
            ref={axisLineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[1.5px] bg-[var(--accent-forest)] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-16 md:space-y-20">
            {EXPERIENCE_ENTRIES.map((entry, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li
                  key={entry.id}
                  data-exp-item
                  className="relative grid grid-cols-1 gap-4 pl-12 md:grid-cols-12 md:gap-8 md:pl-0"
                >
                  {/* Axis node */}
                  <span
                    data-exp-dot
                    aria-hidden="true"
                    className="absolute top-2.5 left-[11px] h-3 w-3 rounded-full border-2 border-[var(--accent-forest)] bg-[var(--surface-milky)] md:left-1/2 md:-translate-x-1/2"
                  />

                  {/* Year Indicator */}
                  <div
                    data-exp-year
                    className={cn(
                      "md:col-span-5",
                      isLeft
                        ? "md:order-1 md:pr-10 md:text-right"
                        : "md:order-2 md:col-start-8 md:pl-10 md:text-left"
                    )}
                  >
                    <span className="font-display text-[clamp(2.4rem,4.5vw,4rem)] leading-none text-[var(--accent-forest)]">
                      {entry.year}
                    </span>
                    {entry.organization && (
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                        {entry.organization}
                      </p>
                    )}
                  </div>

                  {/* Role & Details */}
                  <div
                    data-exp-content
                    className={cn(
                      "md:col-span-5",
                      isLeft
                        ? "md:order-2 md:col-start-8 md:pl-10"
                        : "md:order-1 md:pr-10 md:text-right"
                    )}
                  >
                    <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] leading-tight text-[var(--ink-primary)]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--ink-forest-light)]">
                      {entry.role}
                    </p>

                    <div data-exp-desc className="mt-4">
                      <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                        {entry.summary}
                      </p>

                      {entry.points.length > 0 && (
                        <ul
                          className={cn(
                            "mt-4 space-y-1.5 border-t border-[var(--rule-light)] pt-3 text-sm text-[var(--ink-primary)]/85",
                            !isLeft && "md:flex md:flex-col md:items-end"
                          )}
                        >
                          {entry.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
