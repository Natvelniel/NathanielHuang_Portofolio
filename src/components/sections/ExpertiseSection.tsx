"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { skillTiers, skillOmissionNote } from "@/content/skills";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CornerMarks } from "@/components/ui/CornerMarks";

type ProjectFilter = "all" | "vecta" | "patawi";

const filterOptions = [
  { id: "all", label: "All Evidence", dot: "" },
  { id: "vecta", label: "Vecta", dot: "bg-[#1c5e4e]" },
  { id: "patawi", label: "Patawi BrewSpace", dot: "bg-[#8b5a3c]" },
] as const;

function detectProjectTags(context: string): ProjectFilter[] {
  const tags: ProjectFilter[] = [];
  const lower = context.toLowerCase();
  if (lower.includes("vecta")) tags.push("vecta");
  if (lower.includes("patawi")) tags.push("patawi");
  return tags;
}

export function ExpertiseSection() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [hoveredTag, setHoveredTag] = useState<ProjectFilter | null>(null);
  const activeTag = hoveredTag ?? (filter !== "all" ? filter : null);

  const trayRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  const syncPill = useCallback(() => {
    const tray = trayRef.current;
    const btn = btnRefs.current[filter];
    if (!tray || !btn) return;
    const tRect = tray.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    setPill({
      left: bRect.left - tRect.left,
      width: bRect.width,
      ready: true,
    });
  }, [filter]);

  useEffect(() => {
    syncPill();
    window.addEventListener("resize", syncPill, { passive: true });
    return () => window.removeEventListener("resize", syncPill);
  }, [syncPill]);

  const primaryTier = skillTiers[0];
  const secondaryTiers = skillTiers.slice(1);

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="surface-silver sheet-seam-light relative z-10 overflow-x-clip py-24 sm:py-32 lg:py-36"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word right-[-2vw] top-14 text-[rgba(16,19,18,0.03)]"
      >
        STACK
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-6 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="expertise-heading" className="display-chapter text-[#101312]">
              <span className="line-mask">
                <span data-split-line className="inline-block">
                  Expertise
                </span>
              </span>
            </h2>
            <p className="mt-3 max-w-[50ch] text-[15px] leading-relaxed text-[#444c47]">
              Classified honestly by evidence—hover a skill or filter by project
              to inspect linked capabilities.
            </p>
          </div>

          <div
            ref={trayRef}
            className="relative flex flex-wrap items-center gap-1 rounded-[11px] bg-[rgba(16,19,18,0.055)] p-1 w-fit"
            role="group"
            aria-label="Highlight skills by project"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1 bottom-1 rounded-[8px] bg-[#101312] transition-[transform,width,opacity] duration-[300ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(${pill.left}px)`,
                width: `${pill.width}px`,
                opacity: pill.ready ? 1 : 0,
              }}
            />
            {filterOptions.map((btn) => {
              const selected = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  ref={(el) => {
                    btnRefs.current[btn.id] = el;
                  }}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(btn.id)}
                  className={`relative z-10 btn-press inline-flex min-h-[38px] items-center gap-2 rounded-[8px] px-3.5 text-[13px] font-semibold transition-colors duration-[200ms] ${
                    selected
                      ? "text-[#eef0ec]"
                      : "text-[#444c47] hover:text-[#101312]"
                  }`}
                >
                  {btn.dot && (
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        selected && btn.id === "vecta"
                          ? "bg-[#8ad4bc]"
                          : selected && btn.id === "patawi"
                            ? "bg-[#f3cba5]"
                            : btn.dot
                      }`}
                    />
                  )}
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 1: Primary Elevated Evidence Plate (12 Verified Items) */}
        <SpotlightCard
          as="article"
          tone="light"
          className="rounded-[14px] border border-[rgba(16,19,18,0.13)] bg-[#f8f9f5] p-6 sm:p-8 lg:p-10"
        >
          <CornerMarks tone="light" insetClass="inset-3.5" />
          <div className="relative z-10">
            <div className="flex flex-col gap-3 border-b border-[rgba(16,19,18,0.12)] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#101312] sm:text-[26px]">
                  {primaryTier.tier}
                </h3>
                <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-[#444c47]">
                  {primaryTier.summary}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0 text-[12px] font-mono tabular-nums text-[#444c47]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#1c5e4e]" aria-hidden="true" />
                  Vecta
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#8b5a3c]" aria-hidden="true" />
                  Patawi
                </span>
                <span className="rounded-[7px] bg-[rgba(16,19,18,0.06)] px-2.5 py-1 text-[#101312]">
                  {String(primaryTier.items.length).padStart(2, "0")} items
                </span>
              </div>
            </div>

            <ul
              data-stagger-group
              className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {primaryTier.items.map((item) => {
                const tags = detectProjectTags(item.context);
                const dimmed = activeTag !== null && !tags.includes(activeTag);
                const highlighted = activeTag !== null && tags.includes(activeTag);

                return (
                  <li
                    key={item.name}
                    data-skill-sweep
                    onMouseEnter={() => {
                      if (tags.length === 1) setHoveredTag(tags[0]);
                    }}
                    onMouseLeave={() => setHoveredTag(null)}
                    className={`skill-row border-b pb-4 transition-[opacity,transform,border-color] duration-[220ms] ${
                      highlighted
                        ? "border-[#1c5e4e] opacity-100"
                        : dimmed
                          ? "border-[rgba(16,19,18,0.08)] opacity-30"
                          : "border-[rgba(16,19,18,0.12)] opacity-100"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15.5px] font-semibold text-[#101312]">
                        {item.name}
                      </span>
                      {tags.length > 0 && (
                        <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                          {tags.includes("vecta") && (
                            <span className="h-2 w-2 rounded-full bg-[#1c5e4e]" />
                          )}
                          {tags.includes("patawi") && (
                            <span className="h-2 w-2 rounded-full bg-[#8b5a3c]" />
                          )}
                        </span>
                      )}
                    </div>
                    <span className="mt-1 block text-[13.5px] leading-snug text-[#444c47]">
                      {item.context}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </SpotlightCard>

        {/* Tiers 2 & 3: Balanced Secondary Side-by-Side Archival Plates */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondaryTiers.map((group) => (
            <SpotlightCard
              key={group.tier}
              as="article"
              tone="muted"
              className="rounded-[14px] border border-[rgba(16,19,18,0.11)] bg-[#e6e9e3] p-6 sm:p-8"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 border-b border-[rgba(16,19,18,0.11)] pb-5">
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[#101312]">
                      {group.tier}
                    </h3>
                    <p className="mt-1.5 max-w-[44ch] text-[14px] leading-relaxed text-[#444c47]">
                      {group.summary}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-[7px] bg-[rgba(16,19,18,0.06)] px-2.5 py-1 font-mono text-[12px] tabular-nums text-[#444c47]">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <ul
                  data-stagger-group
                  className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2"
                >
                  {group.items.map((item) => {
                    const tags = detectProjectTags(item.context);
                    const dimmed = activeTag !== null && !tags.includes(activeTag);
                    const highlighted =
                      activeTag !== null && tags.includes(activeTag);

                    return (
                      <li
                        key={item.name}
                        data-skill-sweep
                        className={`skill-row border-b pb-3.5 transition-[opacity,transform,border-color] duration-[220ms] ${
                          highlighted
                            ? "border-[#1c5e4e] opacity-100"
                            : dimmed
                              ? "border-[rgba(16,19,18,0.08)] opacity-30"
                              : "border-[rgba(16,19,18,0.1)] opacity-100"
                        }`}
                      >
                        <span className="block text-[15px] font-semibold text-[#101312]">
                          {item.name}
                        </span>
                        <span className="mt-1 block text-[13px] leading-snug text-[#444c47]">
                          {item.context}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <p className="mt-8 rounded-[10px] border border-[rgba(16,19,18,0.1)] bg-[#e6e9e3]/70 px-4 py-3 max-w-[74ch] text-[13px] leading-relaxed text-[#444c47]">
          {skillOmissionNote}
        </p>
      </div>
    </section>
  );
}
