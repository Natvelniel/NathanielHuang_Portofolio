"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PATAWI_PROJECT } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { cn } from "@/lib/utils";
import { DURATION, EASE, SCROLL, STAGGER } from "@/lib/motion-config";

export function PatawiShowcase() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Distinct Patawi choreography (PRD Section 6.4):
      // 1. Product imagery reveals through a mask
      // 2. Interface screenshots slide into position
      // 3. Elements shift into composed arrangement
      // 4. Supporting descriptions appear independently
      // 5. Composition settles
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: SCROLL.enter,
          once: true,
        },
      });

      tl.fromTo(
        root.querySelector("[data-patawi-shot-1]"),
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.transition, ease: EASE.reveal, clearProps: "clipPath" },
        0
      )
        .from(
          root.querySelector("[data-patawi-shot-2]"),
          { x: 42, y: 24, opacity: 0, duration: DURATION.assembly, ease: EASE.decel, clearProps: "transform,opacity" },
          0.2
        )
        .from(
          root.querySelectorAll("[data-patawi-text]"),
          { x: -24, opacity: 0, duration: DURATION.support, stagger: STAGGER.small, ease: EASE.decel, clearProps: "transform,opacity" },
          0.24
        )
        .from(
          root.querySelectorAll("[data-patawi-feature]"),
          { y: 18, opacity: 0, duration: DURATION.textReveal, stagger: 0.05, ease: EASE.decel, clearProps: "transform,opacity" },
          0.36
        );

      // Gentle desktop scroll shift between the two live screenshots (caption-safe amplitude)
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          root.querySelector("[data-patawi-shot-2]"),
          { y: 12 },
          {
            y: -6,
            ease: "none",
            scrollTrigger: {
              trigger: root.querySelector("[data-patawi-gallery]"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <article
      ref={rootRef}
      aria-labelledby="project-patawi-title"
      className="mt-24 border-t border-[var(--rule-dark)] pt-14 md:mt-32 md:pt-20"
    >
      {/* Reversed Asymmetric Split distinct from Vecta */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Editorial Description Column */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div data-patawi-text className="mb-5 flex flex-wrap items-center gap-4">
            <span className="type-meta text-[var(--ink-forest-dark)]">
              Project {PATAWI_PROJECT.index} / Web App
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-[var(--rule-dark-strong)]" />
            <span className="text-xs font-medium text-[var(--ink-inverse-muted)]">
              {PATAWI_PROJECT.type}
            </span>
          </div>

          <h3
            id="project-patawi-title"
            data-patawi-text
            className="type-project text-[var(--surface-milky)]"
          >
            {PATAWI_PROJECT.name}
          </h3>

          <p
            data-patawi-text
            className="mt-6 font-display text-[clamp(1.3rem,2vw,1.7rem)] leading-snug text-[var(--surface-milky)]/90"
          >
            {PATAWI_PROJECT.tagline}
          </p>

          <p
            data-patawi-text
            className="type-body mt-5 text-[var(--ink-inverse-muted)]"
          >
            {PATAWI_PROJECT.overview}
          </p>

          <div data-patawi-text className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              href={PATAWI_PROJECT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="inverse-primary"
              externalIcon
            >
              Visit Live App
            </Button>
          </div>

          {/* Honest stack note */}
          <p
            data-patawi-text
            className="mt-8 border-t border-[var(--rule-dark)] pt-4 text-xs leading-relaxed text-[var(--ink-inverse-muted)]"
          >
            <strong className="font-semibold text-[var(--surface-milky)]">
              Tech stack:
            </strong>{" "}
            {PATAWI_PROJECT.stackNote}
          </p>
        </div>

        {/* Right Live Screenshots Composed Arrangement */}
        <div
          data-patawi-gallery
          className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-7"
        >
          <div data-patawi-shot-1>
            <ProjectMedia
              mode="image"
              src={PATAWI_PROJECT.screenshots[0].src}
              alt={PATAWI_PROJECT.screenshots[0].alt}
              width={PATAWI_PROJECT.screenshots[0].width}
              height={PATAWI_PROJECT.screenshots[0].height}
              caption={PATAWI_PROJECT.screenshots[0].caption}
              surface="dark"
              aspect="16/10"
            />
          </div>

          <div
            data-patawi-shot-2
            className="relative z-10 w-full sm:mt-3 sm:ml-auto sm:w-[82%] lg:mt-4 lg:w-[76%]"
          >
            <ProjectMedia
              mode="image"
              src={PATAWI_PROJECT.screenshots[1].src}
              alt={PATAWI_PROJECT.screenshots[1].alt}
              width={PATAWI_PROJECT.screenshots[1].width}
              height={PATAWI_PROJECT.screenshots[1].height}
              caption={PATAWI_PROJECT.screenshots[1].caption}
              surface="dark"
              aspect="16/10"
              elevated
            />
          </div>
        </div>
      </div>

      {/* Verified Feature Breakdown */}
      <div className="mt-14 border-t border-[var(--rule-dark)] pt-10">
        <p className="type-meta mb-6 text-[var(--ink-forest-dark)]">
          Verified Live Application Features
        </p>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {PATAWI_PROJECT.features.map((feat) => (
            <li
              key={feat.title}
              data-patawi-feature
              className="flex flex-col gap-2 border-t border-[var(--rule-dark)] pt-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-sm font-semibold text-[var(--surface-milky)]">
                  {feat.title}
                </h4>
                <span
                  className={cn(
                    "shrink-0 rounded-[var(--radius-pill)] px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
                    feat.status === "implemented"
                      ? "bg-[var(--accent-forest)]/30 text-[#C5DEC9]"
                      : "border border-[var(--rule-dark-strong)] text-[var(--ink-inverse-muted)]"
                  )}
                >
                  {feat.status === "implemented"
                    ? "Verified"
                    : feat.status === "partial"
                      ? "Token-gated"
                      : "Auth-gated"}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--ink-inverse-muted)]">
                {feat.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
