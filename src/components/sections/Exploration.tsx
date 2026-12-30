"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { INTEREST_FIELDS } from "@/data/interests";
import { Container } from "@/components/ui/Container";
import { ExplorationWeb } from "@/components/graphics/ExplorationWeb";
import { cn } from "@/lib/utils";
import { DURATION, EASE, SCROLL, STAGGER, setMotionState } from "@/lib/motion-config";

export function Exploration() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-topic-group]"));

      // Each topic group enters from its own spatial direction
      cards.forEach((card) => {
        const dir = card.dataset.direction;
        const fromVars =
          dir === "left"
            ? { x: -40, y: 0 }
            : dir === "right"
              ? { x: 40, y: 0 }
              : { x: 0, y: 36 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: SCROLL.enterEarly,
            once: true,
          },
          onStart: () => setMotionState(section, "active"),
          onComplete: () => setMotionState(section, "resting"),
        });

        tl.from(card, {
          ...fromVars,
          opacity: 0,
          duration: DURATION.assembly,
          ease: EASE.reveal,
          clearProps: "transform,opacity",
        }).from(
          card.querySelectorAll("[data-topic-chip]"),
          {
            y: 12,
            opacity: 0,
            duration: 0.45,
            stagger: STAGGER.small,
            ease: EASE.decel,
            clearProps: "transform,opacity",
          },
          0.25
        );
      });

      // Selective scroll-linked drift transforming relationships between topic keywords
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          section.querySelectorAll("[data-drift-odd]"),
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: section.querySelector("[data-exploration-grid]"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          section.querySelectorAll("[data-drift-even]"),
          { y: -14 },
          {
            y: 14,
            ease: "none",
            scrollTrigger: {
              trigger: section.querySelector("[data-exploration-grid]"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setMotionState(section, "resting");
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="exploration"
      ref={sectionRef}
      data-surface="light"
      data-motion-state="initial"
      className="relative overflow-x-clip bg-[var(--surface-milky)] pb-[var(--section-space-lg)]"
    >
      {/* T5 Structural Transformation connector from Experience timeline */}
      <ExplorationWeb />

      <Container className="pt-8 md:pt-10">
        <div className="mx-auto mb-16 max-w-[720px] md:text-center">
          <p className="type-meta text-[var(--ink-forest-light)]">
            05 / Exploration &amp; Interests
          </p>
          <h2 className="type-section mt-4 text-[var(--ink-primary)]">
            Connected Curiosities
          </h2>
          <p className="type-body mx-auto mt-4 max-w-[56ch] text-[var(--ink-muted)]">
            Questions beyond writing code that shape how I read problems, interpret
            systems, and reflect on the people who use them. Presented strictly as
            personal intellectual interests, not professional qualifications.
          </p>
        </div>

        {/* Three asymmetric connected thematic compositions */}
        <div
          data-exploration-grid
          className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10"
        >
          {INTEREST_FIELDS.map((field, idx) => (
            <article
              key={field.id}
              data-topic-group
              data-direction={field.direction}
              {...(idx % 2 === 0 ? { "data-drift-odd": true } : { "data-drift-even": true })}
              className={cn(
                "flex flex-col border-t border-[var(--rule-light-strong)] pt-7",
                idx === 1 && "lg:mt-14"
              )}
            >
              <span className="type-meta text-[var(--ink-forest-light)]">
                Field {field.index}
              </span>
              <h3 className="mt-4 font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.05] text-[var(--ink-primary)]">
                {field.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {field.description}
              </p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {field.topics.map((topic) => (
                  <li
                    key={topic}
                    data-topic-chip
                    className="rounded-[var(--radius-pill)] border border-[var(--rule-light-strong)] bg-[var(--surface-milky-deep)]/60 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-forest)] hover:text-[var(--ink-forest-light)]"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
