"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILL_STATUS_META,
  type SkillStatus,
} from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { DURATION, EASE, SCROLL, STAGGER, setMotionState } from "@/lib/motion-config";

type FilterValue = "all" | SkillStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "used", label: "Used in Projects" },
  { value: "familiar", label: "Familiar" },
  { value: "exploring", label: "Currently Exploring" },
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const driftRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [expandedId, setExpandedId] = useState<string>("languages");

  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.map((category) => ({
      ...category,
      items:
        filter === "all"
          ? category.items
          : category.items.filter((item) => item.status === filter),
    })).filter((category) => category.items.length > 0);
  }, [filter]);

  const totalVisible = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Category rows enter from alternating left/right directions
      const rows = Array.from(section.querySelectorAll<HTMLElement>("[data-skill-row]"));
      rows.forEach((row, index) => {
        const fromX = index % 2 === 0 ? -30 : 30;
        gsap.from(row, {
          x: fromX,
          opacity: 0,
          duration: DURATION.support,
          ease: EASE.decel,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: row,
            start: SCROLL.enterEarly,
            once: true,
          },
        });
      });

      // Progressive header & filter entry
      gsap.from(section.querySelectorAll("[data-skill-head]"), {
        y: 22,
        opacity: 0,
        duration: DURATION.support,
        stagger: STAGGER.small,
        ease: EASE.decel,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: SCROLL.enter,
          once: true,
          onEnter: () => setMotionState(section, "active"),
          onLeave: () => setMotionState(section, "resting"),
        },
      });

      // Scroll-linked horizontal shift on desktop technical index strip (T3 prep)
      mm.add("(min-width: 1024px)", () => {
        if (driftRef.current) {
          gsap.fromTo(
            driftRef.current,
            { xPercent: 4 },
            {
              xPercent: -10,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );
        }
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setMotionState(section, "resting");
    });

    return () => mm.revert();
  }, []);

  const toggleCategory = (id: string) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      data-surface="light"
      data-motion-state="initial"
      className="relative overflow-x-clip bg-[var(--surface-milky-deep)] py-[var(--section-space-md)]"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-skill-head className="type-meta text-[var(--ink-forest-light)]">
              02 / Skills &amp; Capabilities
            </p>
            <h2 data-skill-head className="type-section mt-4 text-[var(--ink-primary)]">
              Technical Index
            </h2>
            <p
              data-skill-head
              className="type-body mt-4 max-w-[54ch] text-[var(--ink-muted)]"
            >
              Capabilities are classified honestly by evidence rather than arbitrary
              percentage bars. Items verified directly in repository code are marked
              explicitly; candidate entries remain labeled for review.
            </p>
          </div>

          {/* Interactive Tier Filter */}
          <div
            data-skill-head
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter capabilities by usage status"
          >
            {FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.value)}
                  className={cn(
                    "min-h-[44px] rounded-[var(--radius-pill)] border px-4 text-xs font-semibold tracking-[0.02em] transition-[background-color,border-color,color] duration-200",
                    active
                      ? "border-[var(--surface-charcoal)] bg-[var(--surface-charcoal)] text-[var(--surface-milky)]"
                      : "border-[var(--rule-light-strong)] bg-transparent text-[var(--ink-primary)] hover:border-[var(--accent-forest)] hover:text-[var(--ink-forest-light)]"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Legend */}
        <div
          data-skill-head
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--rule-light)] py-4 text-xs text-[var(--ink-muted)]"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {(Object.keys(SKILL_STATUS_META) as SkillStatus[]).map((key) => (
              <span key={key} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-block h-2 w-2 rounded-full",
                    key === "used" && "bg-[var(--accent-forest)]",
                    key === "familiar" && "border border-[var(--ink-primary)] bg-transparent",
                    key === "exploring" && "bg-[var(--ink-muted)]/60"
                  )}
                />
                <span className="font-semibold text-[var(--ink-primary)]">
                  {SKILL_STATUS_META[key].label}
                </span>
              </span>
            ))}
          </div>
          <p aria-live="polite" className="font-semibold text-[var(--ink-primary)]">
            Showing {totalVisible} {totalVisible === 1 ? "entry" : "entries"} across{" "}
            {filteredCategories.length}{" "}
            {filteredCategories.length === 1 ? "group" : "groups"}
          </p>
        </div>

        {/* Expandable Technical Index Rows */}
        {filteredCategories.length === 0 ? (
          <div className="rounded-[var(--radius-panel)] border border-[var(--rule-light)] bg-[var(--surface-milky)] p-10 text-center">
            <p className="font-display text-2xl text-[var(--ink-primary)]">
              No capabilities match this filter.
            </p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Choose another status filter to view the complete capability index.
            </p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="mt-5 min-h-[44px] rounded-[var(--radius-pill)] bg-[var(--surface-charcoal)] px-5 text-xs font-semibold text-[var(--surface-milky)]"
            >
              Show All Capabilities
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--rule-light-strong)] border-b border-[var(--rule-light-strong)]">
            {filteredCategories.map((category) => {
              const isOpen = filter !== "all" || expandedId === category.id;
              return (
                <article
                  key={category.id}
                  data-skill-row
                  className="transition-colors duration-200"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`skill-panel-${category.id}`}
                      onClick={() => toggleCategory(category.id)}
                      className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
                        <span className="type-meta w-8 shrink-0 text-[var(--ink-forest-light)] sm:translate-y-[-2px]">
                          {category.index}
                        </span>
                        <span className="font-display text-[clamp(1.65rem,3vw,2.6rem)] leading-tight text-[var(--ink-primary)] transition-colors duration-200 group-hover:text-[var(--ink-forest-light)]">
                          {category.title}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-4">
                        <span className="hidden text-xs font-semibold text-[var(--ink-muted)] sm:inline">
                          {category.items.length} items
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className={cn(
                            "h-5 w-5 text-[var(--ink-primary)] transition-transform duration-300 [transition-timing-function:var(--ease-decel)]",
                            isOpen && "rotate-180 text-[var(--accent-forest)]"
                          )}
                        />
                      </div>
                    </button>
                  </h3>

                  <div
                    id={`skill-panel-${category.id}`}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 [transition-timing-function:var(--ease-decel)]",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-6 pb-8 sm:pl-16 lg:grid-cols-12">
                        <p className="text-sm leading-relaxed text-[var(--ink-muted)] lg:col-span-4">
                          {category.summary}
                        </p>

                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                          {category.items.map((skill) => (
                            <li
                              key={`${category.id}-${skill.name}`}
                              className="flex flex-col justify-between gap-2 border-t border-[var(--rule-light)] pt-3"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <span className="text-sm font-semibold text-[var(--ink-primary)]">
                                  {skill.name}
                                </span>
                                <span
                                  className={cn(
                                    "shrink-0 rounded-[var(--radius-pill)] px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
                                    skill.status === "used" &&
                                      "bg-[var(--accent-forest)]/14 text-[var(--ink-forest-light)]",
                                    skill.status === "familiar" &&
                                      "border border-[var(--rule-light-strong)] text-[var(--ink-primary)]",
                                    skill.status === "exploring" &&
                                      "bg-[var(--surface-charcoal)]/8 text-[var(--ink-muted)]"
                                  )}
                                >
                                  {SKILL_STATUS_META[skill.status].shortLabel}
                                </span>
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                                {skill.evidence}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>

      {/* Scroll-linked shifting index band flowing out toward Projects (T3 Spatial Reorganization) */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-16 overflow-hidden border-t border-[var(--rule-light)] pt-6 select-none"
      >
        <div
          ref={driftRef}
          className="flex w-max items-center gap-10 whitespace-nowrap font-display text-[clamp(1.6rem,3.2vw,2.75rem)] text-[var(--ink-primary)]/35"
        >
          <span>Rust</span>
          <span>/</span>
          <span>TypeScript</span>
          <span>/</span>
          <span>Vue 3</span>
          <span>/</span>
          <span>SQLite WAL</span>
          <span>/</span>
          <span>FastAPI</span>
          <span>/</span>
          <span>Tauri 2</span>
          <span>/</span>
          <span>Offline Embeddings</span>
          <span>/</span>
          <span>Analytical Systems</span>
          <span>/</span>
          <span>Gemini BYOK</span>
        </div>
      </div>
    </section>
  );
}
