"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Structural Transformation connector (PRD T5: Experience -> Exploration).
 * Extends the vertical timeline line and branches into the three thematic exploration pillars.
 */
export function ExplorationWeb() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path[data-draw]"));
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        ease: "none",
        stagger: 0.08,
        scrollTrigger: {
          trigger: svg,
          start: "top 86%",
          end: "bottom 42%",
          scrub: 0.7,
        },
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      paths.forEach((p) => {
        gsap.set(p, { clearProps: "strokeDasharray,strokeDashoffset" });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[1160px] overflow-hidden">
      <svg
        ref={svgRef}
        viewBox="0 0 1160 150"
        fill="none"
        className="hidden h-[132px] w-full md:block"
        preserveAspectRatio="none"
      >
        {/* Central stem arriving from Experience timeline */}
        <path
          data-draw="stem"
          d="M580 0 V56"
          stroke="#537B62"
          strokeWidth="1.5"
        />
        {/* Organic branch to Left theme: AI & Intelligent Systems */}
        <path
          data-draw="left"
          d="M580 56 C580 104, 195 72, 195 148"
          stroke="#1C2420"
          strokeOpacity="0.32"
          strokeWidth="1.25"
        />
        {/* Vertical branch to Center theme: Human & Society */}
        <path
          data-draw="center"
          d="M580 56 V148"
          stroke="#537B62"
          strokeWidth="1.5"
        />
        {/* Organic branch to Right theme: Philosophy */}
        <path
          data-draw="right"
          d="M580 56 C580 104, 965 72, 965 148"
          stroke="#1C2420"
          strokeOpacity="0.32"
          strokeWidth="1.25"
        />
        {/* Branch junction node */}
        <circle cx="580" cy="56" r="4" fill="#537B62" />
      </svg>

      {/* Mobile vertical structural connector */}
      <div className="flex justify-start pl-4 md:hidden">
        <div className="h-14 w-[1.5px] bg-[var(--accent-forest)]/70" />
      </div>
    </div>
  );
}
