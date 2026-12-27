"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { explorationTopics } from "@/content/exploration";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CornerMarks } from "@/components/ui/CornerMarks";

export function ExplorationSection() {
  const [activeId, setActiveId] = useState(explorationTopics[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isFirstRender = useRef(true);
  const [indicator, setIndicator] = useState({ top: 0, height: 60, ready: false });

  const activeTopic =
    explorationTopics.find((t) => t.id === activeId) ?? explorationTopics[0];
  const activeIndex = explorationTopics.findIndex((t) => t.id === activeTopic.id);

  const syncIndicator = useCallback(() => {
    const list = listRef.current;
    const btn = tabRefs.current[activeId];
    if (!list || !btn) return;
    const lRect = list.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    setIndicator({
      top: bRect.top - lRect.top,
      height: bRect.height,
      ready: true,
    });
  }, [activeId]);

  useEffect(() => {
    syncIndicator();
    window.addEventListener("resize", syncIndicator, { passive: true });
    return () => window.removeEventListener("resize", syncIndicator);
  }, [syncIndicator]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const panel = panelRef.current;
    if (!panel) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const pieces = panel.querySelectorAll("[data-tab-piece]");
    const themes = panel.querySelectorAll("[data-tab-theme]");

    if (prefersReduced) {
      gsap.fromTo(
        panel,
        { opacity: 0.5 },
        { opacity: 1, duration: 0.14, ease: "power2.out", overwrite: "auto" },
      );
      return;
    }

    gsap.fromTo(
      pieces,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.26,
        stagger: 0.035,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
      },
    );

    gsap.fromTo(
      themes,
      { y: 6, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.22,
        delay: 0.06,
        stagger: 0.025,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
      },
    );
  }, [activeId]);

  return (
    <section
      id="exploration"
      aria-labelledby="exploration-heading"
      className="dark-atmosphere-left sheet-seam-dark relative z-10 overflow-x-clip py-24 sm:py-32 lg:py-36"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word left-[-2vw] top-14 text-[rgba(238,240,236,0.028)]"
      >
        BEYOND
      </span>
      <div
        data-aperture-section
        className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div data-scroll-reveal className="lg:col-span-5">
            <h2
              id="exploration-heading"
              className="display-chapter text-[#eef0ec]"
            >
              Beyond{" "}
              <span className="serif-soul text-[1.12em] text-[#8ad4bc]">
                Code
              </span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-[#b2b8b3]">
              Personal intellectual interests outside formal technical
              qualifications—shared honestly as curiosity, never as credentials
              or research claims.
            </p>

            <div
              ref={listRef}
              role="tablist"
              aria-label="Exploration topics"
              onKeyDown={(e) => {
                const idx = explorationTopics.findIndex((t) => t.id === activeId);
                if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                  e.preventDefault();
                  const next = explorationTopics[(idx + 1) % explorationTopics.length];
                  setActiveId(next.id);
                  document.getElementById(`tab-${next.id}`)?.focus();
                } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  const prev =
                    explorationTopics[
                      (idx - 1 + explorationTopics.length) % explorationTopics.length
                    ];
                  setActiveId(prev.id);
                  document.getElementById(`tab-${prev.id}`)?.focus();
                }
              }}
              className="relative mt-9 flex flex-col gap-2"
            >
              {/* Smooth vertical sliding plate indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-0 rounded-[10px] bg-[#eef0ec] transition-[transform,height,opacity] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateY(${indicator.top}px)`,
                  height: `${indicator.height}px`,
                  opacity: indicator.ready ? 1 : 0,
                }}
              />

              {explorationTopics.map((topic, index) => {
                const isSelected = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    ref={(el) => {
                      tabRefs.current[topic.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${topic.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${topic.id}`}
                    onClick={() => setActiveId(topic.id)}
                    className={`relative z-10 flex min-h-[60px] w-full items-center justify-between rounded-[10px] border px-4.5 text-left transition-[border-color,padding-left,color,transform] duration-[200ms] ease-out active:scale-[0.99] ${
                      isSelected
                        ? "border-transparent bg-transparent text-[#101312]"
                        : "border-[rgba(238,240,236,0.12)] bg-[#141917]/55 text-[#eef0ec] hover:border-[rgba(138,212,188,0.38)] hover:pl-5"
                    }`}
                  >
                    <span className="text-[16.5px] font-semibold tracking-[-0.01em]">
                      {topic.title}
                    </span>
                    <span
                      className={`font-mono text-[12px] tabular-nums ${
                        isSelected ? "text-[#1c5e4e]" : "text-[#8ad4bc]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Centered elevated dark reading monolith */}
          <div className="lg:col-span-7">
            <SpotlightCard
              as="div"
              tone="dark"
              className="rounded-[14px] border border-[rgba(238,240,236,0.13)] bg-[#161b19] p-8 sm:p-10 lg:p-12"
            >
              <CornerMarks tone="teal" insetClass="inset-3.5" />
              <div
                ref={panelRef}
                role="tabpanel"
                id={`panel-${activeTopic.id}`}
                aria-labelledby={`tab-${activeTopic.id}`}
                className="relative z-10"
              >
                <span
                  aria-hidden="true"
                  className="serif-soul pointer-events-none select-none absolute -top-10 right-2 text-[172px] leading-none text-[rgba(138,212,188,0.08)]"
                >
                  &ldquo;
                </span>

                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[rgba(238,240,236,0.1)] pb-4">
                  <span className="font-mono text-[12px] tabular-nums text-[#8ad4bc]">
                    0{activeIndex + 1} / 0{explorationTopics.length}
                  </span>
                  <span className="text-[12px] font-medium text-[#b2b8b3]">
                    {activeTopic.title}
                  </span>
                </div>

                <p
                  data-tab-piece
                  data-tracking-settle
                  className="serif-soul relative z-10 mt-8 text-3xl leading-[1.2] text-[#eef0ec] sm:text-[2.55rem] max-w-[26ch]"
                >
                  &ldquo;{activeTopic.question}&rdquo;
                </p>

                <p
                  data-tab-piece
                  className="relative z-10 mt-6 max-w-[58ch] text-[16px] leading-[1.72] text-[#b2b8b3] sm:text-[17px]"
                >
                  {activeTopic.reflection}
                </p>

                <ul
                  aria-label={`${activeTopic.title} themes`}
                  className="relative z-10 mt-8 flex flex-wrap gap-2 border-t border-[rgba(238,240,236,0.1)] pt-5"
                >
                  {activeTopic.themes.map((theme) => (
                    <li
                      key={theme}
                      data-tab-theme
                      className="rounded-full border border-[rgba(138,212,188,0.28)] bg-[rgba(138,212,188,0.07)] px-3.5 py-1 text-[12.5px] font-medium text-[#8ad4bc]"
                    >
                      {theme}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
