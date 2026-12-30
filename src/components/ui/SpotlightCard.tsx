"use client";

import type { PointerEvent, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  tone?: "titanium" | "elevated";
  className?: string;
  as?: "div" | "article" | "aside";
}

export function SpotlightCard({
  children,
  tone = "titanium",
  className = "",
  as = "div",
}: SpotlightCardProps) {
  function handleMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--sx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--sy", `${event.clientY - rect.top}px`);
  }

  const Tag = as;
  const toneClass =
    tone === "elevated"
      ? "spotlight-card spotlight-elevated"
      : "spotlight-card spotlight-titanium";

  return (
    <Tag
      onPointerMove={handleMove}
      className={`${toneClass} relative overflow-hidden ${className}`}
    >
      {children}
    </Tag>
  );
}
