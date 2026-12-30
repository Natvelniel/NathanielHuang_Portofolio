"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ClosingMotif } from "@/components/graphics/ClosingMotif";
import { DURATION, EASE, SCROLL, STAGGER, setMotionState } from "@/lib/motion-config";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // T6 Organic Flow & Settling into quiet Deep Charcoal stage
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: SCROLL.enter,
          once: true,
        },
        onStart: () => setMotionState(section, "entering"),
        onComplete: () => setMotionState(section, "resting"),
      });

      tl.fromTo(
        section.querySelectorAll("[data-contact-mask]"),
        { yPercent: 108 },
        { yPercent: 0, duration: DURATION.transition, stagger: STAGGER.major, ease: EASE.reveal, clearProps: "transform" },
        0
      )
        .from(
          section.querySelectorAll("[data-contact-item]"),
          { y: 20, opacity: 0, duration: DURATION.support, stagger: STAGGER.small, ease: EASE.decel, clearProps: "transform,opacity" },
          0.32
        )
        .from(
          section.querySelectorAll("[data-closing-motif] [data-cm]"),
          { scale: 0.9, opacity: 0, transformOrigin: "130px 130px", duration: 0.9, stagger: 0.08, ease: EASE.reveal, clearProps: "transform,opacity" },
          0.2
        );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setMotionState(section, "resting");
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-surface="dark"
      data-motion-state="initial"
      className="relative overflow-hidden bg-[var(--surface-charcoal)] pt-[var(--section-space-lg)] pb-20 text-[var(--surface-milky)] md:pb-28"
    >
      {/* Subtle tonal top transition edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[var(--rule-dark-strong)]"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p data-contact-item className="type-meta text-[var(--ink-forest-dark)]">
              06 / Contact
            </p>

            <h2 className="type-hero mt-6 text-[var(--surface-milky)]">
              <span className="mask-line">
                <span data-contact-mask>{PROFILE.contact.headlineLines[0]}</span>
              </span>
              <span className="mask-line mt-1">
                <span data-contact-mask className="italic text-[var(--ink-forest-dark)]">
                  {PROFILE.contact.headlineLines[1]}
                </span>
              </span>
            </h2>

            <p
              data-contact-item
              className="type-body mt-8 max-w-[48ch] text-[var(--ink-inverse-muted)]"
            >
              {PROFILE.contact.support}
            </p>

            <div data-contact-item className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse-primary"
                magnetic
                externalIcon
              >
                Connect on LinkedIn
              </Button>
              <Button
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse-secondary"
                magnetic
                externalIcon
              >
                Explore GitHub
              </Button>
            </div>

            {PROFILE.contact.email ? (
              <p data-contact-item className="mt-8 text-sm text-[var(--ink-inverse-muted)]">
                Email:{" "}
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="editorial-underline text-[var(--surface-milky)]"
                >
                  {PROFILE.contact.email}
                </a>
              </p>
            ) : (
              <p data-contact-item className="mt-8 text-xs text-[var(--ink-inverse-muted)]">
                Direct email is omitted here until a verified address is added. LinkedIn and
                GitHub above are active contact channels.
              </p>
            )}
          </div>

          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <ClosingMotif />
          </div>
        </div>
      </Container>
    </section>
  );
}
