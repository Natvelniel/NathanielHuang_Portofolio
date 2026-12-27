"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { explorationTopics } from "@/content/exploration";

export function ExplorationSection() {
  const [activeId, setActiveId] = useState(explorationTopics[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const activeTopic =
    explorationTopics.find((t) => t.id === activeId) ?? explorationTopics[0];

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

    // Pure GPU transform + opacity (zero blur raster cost so swaps stay razor-sharp & instant)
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
      className="surface-basalt py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-scroll-reveal className="lg:col-span-5">
            <h2
              id="exploration-heading"
              className="display-chapter text-[#eef0ec]"
            >
              Beyond Code
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-[#b2b8b3]">
              Personal intellectual interests outside formal technical
              qualifications—shared honestly as curiosity, never as credentials
              or research claims.
            </p>

            <div
              role="tablist"
              aria-label="Exploration topics"
              className="mt-10 flex flex-col border-t border-[rgba(238,240,236,0.14)]"
            >
              {explorationTopics.map((topic, index) => {
                const isSelected = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    id={`tab-${topic.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${topic.id}`}
                    onClick={() => setActiveId(topic.id)}
                    className={`flex min-h-[62px] w-full items-center justify-between border-b border-[rgba(238,240,236,0.14)] px-4 text-left transition-[padding-left,transform] duration-[150ms] ease-out active:scale-[0.99] ${
                      isSelected
                        ? "bg-[#eef0ec] text-[#101312]"
                        : "bg-transparent text-[#eef0ec] hover:bg-[#171c1a] hover:pl-5"
                    }`}
                  >
                    <span className="text-[17px] font-semibold tracking-[-0.01em]">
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

          <div className="lg:col-span-7 lg:flex lg:flex-col lg:justify-end">
            <div
              ref={panelRef}
              role="tabpanel"
              id={`panel-${activeTopic.id}`}
              aria-labelledby={`tab-${activeTopic.id}`}
              className="border-t border-[rgba(238,240,236,0.16)] pt-8 lg:pt-12"
            >
              <p
                data-tab-piece
                className="text-2xl font-semibold leading-[1.3] tracking-[-0.02em] text-[#eef0ec] sm:text-3xl max-w-[30ch]"
              >
                “{activeTopic.question}”
              </p>

              <p
                data-tab-piece
                className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#b2b8b3] sm:text-[17px]"
              >
                {activeTopic.reflection}
              </p>

              <ul
                aria-label={`${activeTopic.title} themes`}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[rgba(238,240,236,0.1)] pt-5 text-[14px] text-[#8ad4bc]"
              >
                {activeTopic.themes.map((theme) => (
                  <li key={theme} data-tab-theme>
                    {theme}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
