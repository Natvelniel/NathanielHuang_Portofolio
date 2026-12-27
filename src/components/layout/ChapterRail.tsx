"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const chapters = [
  { id: "top", num: "01", label: "Opening", dark: true },
  { id: "about", num: "02", label: "About", dark: false },
  { id: "works", num: "03", label: "Works", dark: true },
  { id: "expertise", num: "04", label: "Expertise", dark: false },
  { id: "experience", num: "05", label: "Experience", dark: false },
  { id: "exploration", num: "06", label: "Beyond Code", dark: true },
  { id: "certifications", num: "07", label: "Credentials", dark: false },
  { id: "contact", num: "08", label: "Contact", dark: true },
];

export function ChapterRail() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState("top");
  const [isPatawi, setIsPatawi] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    let rafId = 0;

    function update() {
      const probeY = Math.min(window.innerHeight * 0.34, 300);
      let matched = "top";
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) matched = c.id;
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = c.id;
          break;
        }
      }
      setActiveId(matched);

      if (matched === "works") {
        const worksEl = document.getElementById("works");
        if (worksEl) {
          const r = worksEl.getBoundingClientRect();
          const scrollable = Math.max(1, r.height - window.innerHeight);
          setIsPatawi(-r.top / scrollable >= 0.48);
        }
      } else {
        setIsPatawi(false);
      }
      rafId = 0;
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHome]);

  if (!isHome) return null;

  const activeChapter =
    chapters.find((c) => c.id === activeId) ?? chapters[0];
  const onDark = activeChapter.dark;

  return (
    <aside
      aria-label="Chapter index"
      className="pointer-events-none fixed right-3.5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-3"
    >
      {chapters.map((chapter) => {
        const isActive = chapter.id === activeId;
        return (
          <a
            key={chapter.id}
            data-chapter-tick
            href={`#${chapter.id}`}
            aria-label={`Jump to chapter ${chapter.num}: ${chapter.label}`}
            aria-current={isActive ? "true" : undefined}
            className="pointer-events-auto group relative flex items-center justify-end py-1"
          >
            <span
              className={`pointer-events-none absolute right-8 whitespace-nowrap rounded-[8px] px-2.5 py-1 text-[12px] font-medium tracking-[0.02em] opacity-0 translate-x-1 transition-[opacity,transform] duration-[180ms] ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 ${
                onDark
                  ? "bg-[#171c1a] text-[#eef0ec] border border-[rgba(238,240,236,0.18)]"
                  : "bg-[#101312] text-[#eef0ec] border border-[#101312]"
              }`}
            >
              {chapter.num} · {chapter.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-[width,background-color] duration-[240ms] ease-out ${
                isActive
                  ? onDark
                    ? isPatawi
                      ? "w-6 bg-[#f3cba5]"
                      : "w-6 bg-[#8ad4bc]"
                    : "w-6 bg-[#1c5e4e]"
                  : onDark
                    ? "w-2.5 bg-[rgba(238,240,236,0.32)] group-hover:w-4 group-hover:bg-[#eef0ec]"
                    : "w-2.5 bg-[rgba(16,19,18,0.28)] group-hover:w-4 group-hover:bg-[#101312]"
              }`}
              aria-hidden="true"
            />
          </a>
        );
      })}
    </aside>
  );
}
