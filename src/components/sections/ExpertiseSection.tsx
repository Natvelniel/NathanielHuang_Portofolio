"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { skillTiers } from "@/content/skills";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type ProjectFilter = "all" | "vecta" | "patawi";

const filterOptions = [
  { id: "all", label: "All Evidence" },
  { id: "vecta", label: "Vecta" },
  { id: "patawi", label: "Patawi BrewSpace" },
] as const;

const tier1Subgroups = [
  {
    label: "Frontend & UI",
    names: ["TypeScript & JavaScript", "React & Next.js", "Vue 3 & Pinia", "Tailwind CSS"],
  },
  {
    label: "Systems & Native",
    names: ["Rust", "Tauri 2", "C#"],
  },
  {
    label: "Data & AI",
    names: ["SQLite", "PostgreSQL / Supabase", "Python & FastAPI", "Gemini API (BYOK)"],
  },
  {
    label: "Delivery",
    names: ["Git & GitHub Actions"],
  },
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
  const activeTag = filter !== "all" ? filter : null;

  const trayRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState({ x: 0, scaleX: 0, ready: false });

  const syncPill = useCallback(() => {
    const tray = trayRef.current;
    const btn = btnRefs.current[filter];
    if (!tray || !btn) return;
    const tRect = tray.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    setPill({
      x: bRect.left - tRect.left,
      scaleX: tRect.width > 0 ? bRect.width / tRect.width : 0,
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
  const primaryByName = new Map(primaryTier.items.map((item) => [item.name, item]));

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative overflow-x-clip scroll-mt-24 pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word right-[-2vw] top-16 text-[oklch(1_0_0/0.026)]"
      >
        STACK
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-shift-band
          className="flex flex-col gap-6 pb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div data-shift-left>
            <h2
              id="expertise-heading"
              className="display-chapter text-[#f5f5f3]"
            >
              Expertise
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#9299a3] text-pretty">
              Classified honestly by repository and project evidence. Filter by
              project to highlight linked capabilities.
            </p>
          </div>

          <div
            ref={trayRef}
            data-shift-right
            className="relative flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter skills by project"
          >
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
                  className={`btn-press inline-flex min-h-[44px] items-center rounded-[8px] px-4 text-[13.5px] font-semibold transition-colors duration-[200ms] ${
                    selected
                      ? "bg-[#f5f5f3] text-[#08090a]"
                      : "border border-[oklch(1_0_0/0.12)] bg-transparent text-[#c8cdd4] hover:border-[oklch(1_0_0/0.24)] hover:text-[#f5f5f3]"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 left-0 right-0 h-[2px] origin-left bg-[#c8cdd4] transition-[transform,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(${pill.x}px) scaleX(${pill.scaleX})`,
                opacity: pill.ready ? 1 : 0,
              }}
            />
          </div>
        </div>

        {/* Tier 1: Flagship Elevated Surface (sole card elevation in Expertise for clear hierarchy) */}
        <div data-shift-band>
          <SpotlightCard
            as="article"
            tone="elevated"
            className="surface-elevated p-6 sm:p-8 lg:p-10"
          >
            <div className="relative z-10">
              <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#f5f5f3] sm:text-[26px]">
                    {primaryTier.tier}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-[#9299a3] text-pretty">
                    {primaryTier.summary}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[12px] tabular-nums text-[#c8cdd4]">
                  {String(primaryTier.items.length).padStart(2, "0")} verified
                </span>
              </div>

              <div
                data-skill-divider
                className="h-px w-full bg-[oklch(1_0_0/0.1)]"
                aria-hidden="true"
              />

              <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2">
                {tier1Subgroups.map((subgroup) => (
                  <div key={subgroup.label} data-skill-group>
                    <h4 className="text-[12.5px] font-semibold tracking-[0.02em] text-[#c8cdd4]">
                      {subgroup.label}
                    </h4>
                    <ul className="mt-3 divide-y divide-[oklch(1_0_0/0.08)] border-t border-[oklch(1_0_0/0.08)]">
                      {subgroup.names.map((name) => {
                        const item = primaryByName.get(name);
                        if (!item) return null;
                        const tags = detectProjectTags(item.context);
                        const dimmed =
                          activeTag !== null && !tags.includes(activeTag);
                        const highlighted =
                          activeTag !== null && tags.includes(activeTag);

                        return (
                          <li
                            key={item.name}
                            data-skill-wave
                            className={`py-3.5 transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              dimmed
                                ? "opacity-25"
                                : highlighted
                                  ? "opacity-100 translate-x-1.5"
                                  : "opacity-100"
                            }`}
                          >
                            <div className="skill-inner">
                              <span
                                className={`block text-[15.5px] font-semibold ${
                                  highlighted ? "text-[#f5f5f3]" : "text-[#e5e7eb]"
                                }`}
                              >
                                {item.name}
                              </span>
                              <span className="mt-0.5 block text-[13.5px] leading-snug text-[#9299a3]">
                                {item.context}
                              </span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Tiers 2 & 3: Ground-plane editorial columns separated by hairlines (zero nested boxes!) */}
        <div
          data-shift-band
          className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16"
        >
          {secondaryTiers.map((group, idx) => (
            <div
              key={group.tier}
              data-shift-left={idx === 0 ? "" : undefined}
              data-shift-right={idx === 1 ? "" : undefined}
            >
              <div
                data-skill-divider
                className="h-px w-full bg-[oklch(1_0_0/0.12)]"
                aria-hidden="true"
              />
              <div className="pt-6">
                <div className="flex items-start justify-between gap-4 pb-5">
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[#f5f5f3]">
                      {group.tier}
                    </h3>
                    <p className="mt-1.5 max-w-[44ch] text-[14px] leading-relaxed text-[#9299a3] text-pretty">
                      {group.summary}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] tabular-nums text-[#9299a3]">
                    0{group.items.length}
                  </span>
                </div>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
                  {group.items.map((item) => {
                    const tags = detectProjectTags(item.context);
                    const dimmed =
                      activeTag !== null && !tags.includes(activeTag);
                    const highlighted =
                      activeTag !== null && tags.includes(activeTag);

                    return (
                      <li
                        key={item.name}
                        className={`border-t border-[oklch(1_0_0/0.08)] py-3.5 transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          dimmed
                            ? "opacity-25"
                            : highlighted
                              ? "opacity-100 translate-x-1.5"
                              : "opacity-100"
                        }`}
                      >
                        <div className="skill-inner">
                          <span
                            className={`block text-[15px] font-semibold ${
                              highlighted ? "text-[#f5f5f3]" : "text-[#e5e7eb]"
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-[#9299a3]">
                            {item.context}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
