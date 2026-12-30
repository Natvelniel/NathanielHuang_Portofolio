"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CircularStampProps {
  size?: number;
  className?: string;
}

export function CircularStamp({ size = 104, className = "" }: CircularStampProps) {
  const ringRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ringRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.to(el, {
        rotation: 180,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
    >
      <svg
        ref={ringRef}
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="will-change-transform"
      >
        <defs>
          <path
            id="sotd-stamp-ring"
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="rgba(200,205,212,0.34)"
          strokeWidth="0.9"
          strokeDasharray="2 4"
        />
        <text
          fill="#c8cdd4"
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="2.3"
          className="font-mono uppercase"
        >
          <textPath href="#sotd-stamp-ring" startOffset="0%">
            THE CURIOUS BUILDER · YK · 2026 ·
          </textPath>
        </text>
      </svg>
      <span className="absolute h-2 w-2 rounded-[2px] rotate-45 bg-[#f5f5f3]" />
    </div>
  );
}
