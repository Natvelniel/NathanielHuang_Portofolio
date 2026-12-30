"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { VECTA_PROJECT } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { cn } from "@/lib/utils";
import { DURATION, EASE, SCROLL, STAGGER } from "@/lib/motion-config";

export function VectaShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const expandFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Masked title reveal
      gsap.fromTo(
        root.querySelectorAll("[data-vecta-mask]"),
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: DURATION.transition,
          stagger: STAGGER.major,
          ease: EASE.reveal,
          clearProps: "transform",
          scrollTrigger: {
            trigger: root,
            start: SCROLL.enter,
            once: true,
          },
        }
      );

      // Panels entering from distinct directions
      gsap.from(root.querySelector("[data-vecta-panel-primary]"), {
        clipPath: "inset(0% 100% 0% 0%)",
        x: -24,
        duration: DURATION.transition,
        ease: EASE.reveal,
        clearProps: "clipPath,transform",
        scrollTrigger: {
          trigger: root.querySelector("[data-vecta-media]"),
          start: SCROLL.enter,
          once: true,
        },
      });

      gsap.from(root.querySelector("[data-vecta-panel-secondary]"), {
        x: 34,
        y: 20,
        opacity: 0,
        duration: DURATION.assembly,
        ease: EASE.decel,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root.querySelector("[data-vecta-media]"),
          start: "top 76%",
          once: true,
        },
      });

      // Scroll-linked subtle expansion on desktop flagship media
      mm.add("(min-width: 1024px)", () => {
        if (expandFrameRef.current) {
          gsap.fromTo(
            expandFrameRef.current,
            { scale: 0.96 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: expandFrameRef.current,
                start: "top 88%",
                end: "center center",
                scrub: 0.8,
              },
            }
          );
        }

        // Typography moves subtly relative to media
        gsap.fromTo(
          root.querySelector("[data-vecta-parallax-meta]"),
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: root.querySelector("[data-vecta-media]"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });

      // Overview -> Architecture / Capabilities progressive reveal
      gsap.from(root.querySelectorAll("[data-vecta-cap]"), {
        y: 22,
        opacity: 0,
        duration: DURATION.textReveal,
        stagger: 0.055,
        ease: EASE.decel,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root.querySelector("[data-vecta-details]"),
          start: SCROLL.enterEarly,
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <article
      ref={rootRef}
      aria-labelledby="project-vecta-title"
      className="border-t border-[var(--rule-dark)] pt-14 md:pt-20"
    >
      {/* Monumental Header */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <span className="type-meta text-[var(--ink-forest-dark)]">
              Project {VECTA_PROJECT.index} / Flagship
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-[var(--rule-dark-strong)]" />
            <span className="text-xs font-medium text-[var(--ink-inverse-muted)]">
              {VECTA_PROJECT.type} / {VECTA_PROJECT.version}
            </span>
          </div>

          <h3
            id="project-vecta-title"
            className="type-project text-[var(--surface-milky)]"
          >
            <span className="mask-line">
              <span data-vecta-mask className="inline-flex items-center gap-4 sm:gap-6">
                <span className="inline-flex h-12 w-12 shrink-0 translate-y-[2px] items-center justify-center rounded-[12px] border border-white/15 bg-[var(--surface-milky)]/95 p-1.5 sm:h-14 sm:w-14">
                  <Image
                    src={VECTA_PROJECT.iconSrc}
                    alt="Vecta application icon"
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span>{VECTA_PROJECT.name}</span>
              </span>
            </span>
          </h3>
        </div>

        <div className="lg:col-span-4 lg:text-right">
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button
              href={VECTA_PROJECT.repository}
              target="_blank"
              rel="noopener noreferrer"
              variant="inverse-primary"
              externalIcon
            >
              View Repository
            </Button>
          </div>
          <div className="mt-3 flex lg:justify-end">
            <EditorialLink
              href={VECTA_PROJECT.releaseUrl}
              external
              tone="dark"
              className="text-xs"
            >
              Latest Releases ({VECTA_PROJECT.version})
            </EditorialLink>
          </div>
        </div>
      </div>

      {/* Lead description */}
      <p className="mt-8 max-w-[60ch] font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-snug text-[var(--surface-milky)]/92">
        {VECTA_PROJECT.tagline}
      </p>

      {/* Layered Media Composition */}
      <div
        data-vecta-media
        ref={expandFrameRef}
        className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
      >
        <div data-vecta-panel-primary className="lg:col-span-8">
          <ProjectMedia
            mode="placeholder"
            surface="dark"
            aspect="16/10"
            label={VECTA_PROJECT.placeholders[0].label}
            caption={VECTA_PROJECT.placeholders[0].caption}
            iconSrc={VECTA_PROJECT.iconSrc}
            iconAlt="Vecta app mark"
            meta="Desktop · Tauri 2"
          />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-4">
          <div data-vecta-panel-secondary>
            <ProjectMedia
              mode="placeholder"
              surface="dark"
              aspect="4/3"
              label={VECTA_PROJECT.placeholders[1].label}
              caption={VECTA_PROJECT.placeholders[1].caption}
              meta="Typst ATS Studio"
            />
          </div>

          <div
            data-vecta-parallax-meta
            className="border-t border-[var(--rule-dark)] pt-5 text-sm leading-relaxed text-[var(--ink-inverse-muted)]"
          >
            <p>{VECTA_PROJECT.overview}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-forest-dark)]">
              Role: {VECTA_PROJECT.role} · {VECTA_PROJECT.license}
            </p>
          </div>
        </div>
      </div>

      {/* Transition into Verified Architecture & Capabilities */}
      <div
        data-vecta-details
        className="mt-16 grid grid-cols-1 gap-12 border-t border-[var(--rule-dark)] pt-12 lg:grid-cols-12"
      >
        {/* Verified Architecture */}
        <div className="lg:col-span-5">
          <p className="type-meta text-[var(--ink-forest-dark)]">
            Verified Architecture (Repo {VECTA_PROJECT.version})
          </p>
          <dl className="mt-6 divide-y divide-[var(--rule-dark)]">
            {VECTA_PROJECT.architecture.map((row) => (
              <div
                key={row.layer}
                data-vecta-cap
                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.05em] text-[var(--ink-inverse-muted)] sm:col-span-5">
                  {row.layer}
                </dt>
                <dd className="text-sm font-medium text-[var(--surface-milky)] sm:col-span-7">
                  {row.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Documented & Verified Capabilities */}
        <div className="lg:col-span-7">
          <p className="type-meta text-[var(--ink-forest-dark)]">
            Implemented &amp; Optional Capabilities
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {VECTA_PROJECT.capabilities.map((cap) => (
              <li
                key={cap.title}
                data-vecta-cap
                className="flex flex-col gap-2 border-t border-[var(--rule-dark)] pt-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm font-semibold text-[var(--surface-milky)]">
                    {cap.title}
                  </h4>
                  <span
                    className={cn(
                      "shrink-0 rounded-[var(--radius-pill)] px-2.5 py-0.5 text-[11px] font-semibold",
                      cap.status === "implemented"
                        ? "bg-[var(--accent-forest)]/30 text-[#C5DEC9]"
                        : "border border-[var(--rule-dark-strong)] text-[var(--ink-inverse-muted)]"
                    )}
                  >
                    {cap.status === "implemented" ? "In Repo" : "Optional"}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-inverse-muted)]">
                  {cap.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
