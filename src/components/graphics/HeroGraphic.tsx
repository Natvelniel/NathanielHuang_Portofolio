"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Intentional 2D architectural graphic reflecting curiosity, exploration, and construction.
 * Composed from intersecting editorial planes, compass arc, and a Forest Green focal quadrant.
 */
export function HeroGraphic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<SVGGElement>(null);
  const layerBRef = useRef<SVGGElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!finePointer || reducedMotion || !containerRef.current) return;
    const host = containerRef.current;
    const xA = layerARef.current ? gsap.quickTo(layerARef.current, "x", { duration: 0.7, ease: "power3.out" }) : null;
    const yA = layerARef.current ? gsap.quickTo(layerARef.current, "y", { duration: 0.7, ease: "power3.out" }) : null;
    const xB = layerBRef.current ? gsap.quickTo(layerBRef.current, "x", { duration: 0.9, ease: "power3.out" }) : null;
    const yB = layerBRef.current ? gsap.quickTo(layerBRef.current, "y", { duration: 0.9, ease: "power3.out" }) : null;

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xA?.(Math.max(-1, Math.min(1, nx)) * 10);
      yA?.(Math.max(-1, Math.min(1, ny)) * 8);
      xB?.(Math.max(-1, Math.min(1, nx)) * -12);
      yB?.(Math.max(-1, Math.min(1, ny)) * -9);
    };

    const onLeave = () => {
      xA?.(0);
      yA?.(0);
      xB?.(0);
      yB?.(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [finePointer, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative mx-auto aspect-[4/5] w-full max-w-[380px] select-none xl:max-w-[420px]"
    >
      <svg
        viewBox="0 0 400 500"
        fill="none"
        className="h-full w-full overflow-visible"
      >
        {/* Outer architectural frame */}
        <rect
          data-hg="frame"
          x="34"
          y="28"
          width="332"
          height="444"
          stroke="#1C2420"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        {/* Intersecting vertical and horizontal construction axes */}
        <line
          data-hg="axis-v"
          x1="196"
          y1="0"
          x2="196"
          y2="500"
          stroke="#1C2420"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <line
          data-hg="axis-h"
          x1="8"
          y1="258"
          x2="392"
          y2="258"
          stroke="#1C2420"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Back layer: charcoal structural monolith */}
        <g ref={layerBRef}>
          <rect
            data-hg="panel-dark"
            x="64"
            y="88"
            width="132"
            height="278"
            fill="#1C2420"
          />
          <rect
            data-hg="strip-paper"
            x="84"
            y="108"
            width="36"
            height="108"
            fill="#F5F5EF"
            fillOpacity="0.14"
          />
        </g>

        {/* Compass arc denoting exploration and inquiry */}
        <circle
          data-hg="arc"
          cx="196"
          cy="258"
          r="138"
          stroke="#537B62"
          strokeWidth="1.25"
          strokeDasharray="6 6"
          strokeOpacity="0.72"
        />
        <circle
          data-hg="arc-solid"
          cx="196"
          cy="258"
          r="98"
          stroke="#1C2420"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        {/* Foreground layer: Forest Green focal quadrant and editorial slab */}
        <g ref={layerARef}>
          <path
            data-hg="quadrant"
            d="M196 144 H324 V258 H196 Z"
            fill="#537B62"
          />
          <path
            data-hg="quarter-circle"
            d="M196 258 H324 C324 328.692 266.692 386 196 386 V258 Z"
            fill="#ECECE3"
            stroke="#1C2420"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle
            data-hg="anchor-dot"
            cx="196"
            cy="258"
            r="6"
            fill="#F5F5EF"
            stroke="#1C2420"
            strokeWidth="1.5"
          />
        </g>

        {/* Subtle editorial index coordinates */}
        <text
          data-hg="label"
          x="64"
          y="74"
          fill="#46504B"
          fontSize="10"
          fontWeight="600"
          letterSpacing="1.6"
        >
          CURIOSITY / 01
        </text>
        <text
          data-hg="label"
          x="212"
          y="412"
          fill="#3F5F4B"
          fontSize="10"
          fontWeight="600"
          letterSpacing="1.6"
        >
          STRUCTURE &amp; PURPOSE
        </text>
      </svg>
    </div>
  );
}
