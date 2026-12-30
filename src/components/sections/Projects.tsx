"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { VectaShowcase } from "@/components/projects/VectaShowcase";
import { PatawiShowcase } from "@/components/projects/PatawiShowcase";
import { DURATION, EASE, SCROLL, setMotionState } from "@/lib/motion-config";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const surface = surfaceRef.current;
    if (!section || !surface) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // T3 Transition (Skills -> Projects): Charcoal canvas expands from a framed plane into full width
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          surface,
          { clipPath: "inset(2% 3% 0% 3% round 24px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 95%",
              end: "top 32%",
              scrub: 0.75,
              onEnter: () => setMotionState(section, "transforming"),
              onLeave: () => setMotionState(section, "active"),
            },
          }
        );
      });

      gsap.from(section.querySelectorAll("[data-projects-head]"), {
        y: 26,
        opacity: 0,
        duration: DURATION.support,
        stagger: 0.08,
        ease: EASE.decel,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: SCROLL.enter,
          once: true,
        },
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setMotionState(section, "resting");
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-surface="dark"
      data-motion-state="initial"
      className="relative overflow-x-clip bg-[var(--surface-milky-deep)]"
    >
      <div
        ref={surfaceRef}
        data-surface="dark"
        className="bg-[var(--surface-charcoal)] pt-[var(--section-space-lg)] pb-[calc(var(--section-space-lg)+2rem)] text-[var(--surface-milky)]"
      >
        <Container>
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p data-projects-head className="type-meta text-[var(--ink-forest-dark)]">
                03 / Selected Projects
              </p>
              <h2 data-projects-head className="type-section mt-4 text-[var(--surface-milky)]">
                Evidence Over Claims
              </h2>
            </div>

            <p
              data-projects-head
              className="type-body max-w-[44ch] text-[var(--ink-inverse-muted)]"
            >
              Two real projects inspected directly against source code and live
              deployment. Unverified details and uncaptured screens remain labeled
              explicitly.
            </p>
          </div>

          <VectaShowcase />
          <PatawiShowcase />
        </Container>
      </div>
    </section>
  );
}
