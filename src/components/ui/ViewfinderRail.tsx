"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

const chapters = [
  { id: "top", num: "01", label: "Opening" },
  { id: "about", num: "02", label: "About" },
  { id: "works", num: "03", label: "Works" },
  { id: "expertise", num: "04", label: "Expertise" },
  { id: "experience", num: "05", label: "Experience" },
  { id: "exploration", num: "06", label: "Beyond Code" },
  { id: "certifications", num: "07", label: "Credentials" },
  { id: "contact", num: "08", label: "Contact" },
] as const;

export function ViewfinderRail() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollToY } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>("top");
  const prevRef = useRef<string>("top");

  useEffect(() => {
    if (!isHome) return;
    let rafId = 0;

    function detect() {
      const probeY = Math.min(window.innerHeight * 0.38, 320);
      let matched: string = "top";
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) matched = ch.id;
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = ch.id;
          break;
        }
      }
      if (matched !== prevRef.current) {
        prevRef.current = matched;
        setActiveId(matched);
      }
      rafId = 0;
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(detect);
    }

    detect();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHome]);

  if (!isHome) return null;

  function handleJump(id: string) {
    if (id === "top") {
      scrollToY(0, 0.9);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const offset = id === "works" ? 0 : -84;
    const targetY = el.getBoundingClientRect().top + window.scrollY + offset;
    scrollToY(Math.max(0, targetY), 0.9);
  }

  return (
    <aside
      aria-label="Chapter index"
      className="pointer-events-none fixed right-3.5 top-1/2 z-40 hidden -translate-y-1/2 2xl:flex flex-col items-end gap-2"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-1.5">
        {chapters.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleJump(ch.id)}
              aria-label={`Jump to ${ch.num} ${ch.label}`}
              aria-current={isActive ? "true" : undefined}
              className="group relative flex h-5 items-center justify-end pl-2 focus:outline-none"
            >
              <span
                className="pointer-events-none absolute right-8 whitespace-nowrap rounded-[5px] bg-[#101216] px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#f5f5f3] opacity-0 translate-x-1 shadow-[0_0_0_1px_oklch(1_0_0/0.12)] transition-[opacity,transform] duration-[200ms] ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
              >
                {ch.num} {ch.label}
              </span>
              <span
                aria-hidden="true"
                className={`block h-px transition-[width,background-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "w-6 bg-[#f5f5f3]"
                    : "w-2.5 bg-[oklch(1_0_0/0.28)] group-hover:w-4 group-hover:bg-[#c8cdd4]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
