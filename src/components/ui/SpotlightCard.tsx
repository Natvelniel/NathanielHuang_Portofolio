"use client";

import type { PointerEvent, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  tone?: "light" | "dark" | "muted";
  className?: string;
  as?: "div" | "article" | "aside";
  cursorLabel?: string;
}

export function SpotlightCard({
  children,
  tone = "light",
  className = "",
  as = "div",
  cursorLabel,
}: SpotlightCardProps) {
  function handleMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--sx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--sy", `${event.clientY - rect.top}px`);
  }

  const Tag = as;
  const toneClass =
    tone === "dark"
      ? "spotlight-card spotlight-dark"
      : tone === "muted"
        ? "spotlight-card spotlight-muted"
        : "spotlight-card spotlight-light";

  return (
    <Tag
      onPointerMove={handleMove}
      data-cursor={cursorLabel}
      className={`${toneClass} relative overflow-hidden ${className}`}
    >
      {children}
    </Tag>
  );
}
