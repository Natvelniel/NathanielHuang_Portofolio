"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (fine.matches && !reduced.matches) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const ringX = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.06, ease: "none" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.06, ease: "none" });

    let shown = false;

    const onMove = (event: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([ring, dot], { x: event.clientX, y: event.clientY });
        setVisible(true);
      }
      ringX(event.clientX);
      ringY(event.clientY);
      dotX(event.clientX);
      dotY(event.clientY);

      const target = event.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? "");
        setActive(true);
      } else if (target?.closest("a, button")) {
        setLabel("");
        setActive(true);
      } else {
        setLabel("");
        setActive(false);
      }
    };

    const onLeave = () => {
      shown = false;
      setVisible(false);
      setLabel("");
      setActive(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = label.length > 0;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[105] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          !visible
            ? "h-7 w-7 opacity-0 border-[rgba(200,205,212,0.42)]"
            : hasLabel
              ? "h-[60px] w-[60px] opacity-100 border-[#c8cdd4] bg-[#08090a]/90 backdrop-blur-md"
              : active
                ? "h-11 w-11 opacity-90 border-[rgba(245,245,243,0.72)] bg-[rgba(200,205,212,0.08)]"
                : "h-7 w-7 opacity-55 border-[rgba(200,205,212,0.4)] bg-transparent"
        }`}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#f5f5f3]">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[106] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5f5f3] transition-opacity duration-[160ms] ${
          visible && !hasLabel ? "opacity-90" : "opacity-0"
        }`}
      />
    </>
  );
}
