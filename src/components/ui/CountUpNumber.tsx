"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CountUpNumberProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

export function CountUpNumber({
  value,
  suffix = "",
  prefix = "",
}: CountUpNumberProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      el.textContent = `${prefix}${value}${suffix}`;
      return;
    }

    const counter = { current: value };
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        counter.current = Math.max(0, Math.floor(value * 0.25));
        gsap.to(counter, {
          current: value,
          duration: 1.05,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.current)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${prefix}${value}${suffix}`;
          },
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [value, prefix, suffix]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
