"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CircularStampProps {
  tone?: "light" | "dark";
  size?: number;
  className?: string;
}

export function CircularStamp({
  tone = "dark",
  size = 112,
  className = "",
}: CircularStampProps) {
  const ringRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ringRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.to(el, {
        rotation: 220,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  const textColor = tone === "dark" ? "#b2b8b3" : "#444c47";
  const ringColor =
    tone === "dark" ? "rgba(138,212,188,0.34)" : "rgba(28,94,78,0.3)";
  const accentColor = tone === "dark" ? "#8ad4bc" : "#1c5e4e";
  const pathId = `stamp-ring-${tone}`;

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
            id={pathId}
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={ringColor}
          strokeWidth="0.9"
          strokeDasharray="2 4"
        />
        <text
          fill={textColor}
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="2.35"
          className="font-mono uppercase"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            THE CURIOUS BUILDER · YK · 2026 ·
          </textPath>
        </text>
      </svg>
      <span
        className="absolute h-2 w-2 rounded-[2px] rotate-45"
        style={{ backgroundColor: accentColor }}
      />
    </div>
  );
}
