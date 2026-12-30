"use client";

import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RealMediaProps {
  mode: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  surface?: "light" | "dark";
  aspect?: "16/10" | "4/3" | "16/9";
  priority?: boolean;
  elevated?: boolean;
  className?: string;
}

interface PlaceholderMediaProps {
  mode: "placeholder";
  label: string;
  caption: string;
  surface?: "light" | "dark";
  aspect?: "16/10" | "4/3" | "16/9";
  iconSrc?: string;
  iconAlt?: string;
  meta?: string;
  className?: string;
}

export function ProjectMedia(props: RealMediaProps | PlaceholderMediaProps) {
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  const aspectClass =
    props.aspect === "4/3"
      ? "aspect-[4/3]"
      : props.aspect === "16/9"
        ? "aspect-[16/9]"
        : "aspect-[16/10]";

  const surface = props.surface ?? "dark";

  if (props.mode === "placeholder") {
    return (
      <figure className={cn("w-full", props.className)}>
        <div
          className={cn(
            "relative flex w-full flex-col justify-between overflow-hidden rounded-[var(--radius-media)] border p-6 sm:p-8",
            aspectClass,
            surface === "dark"
              ? "border-[var(--rule-dark-strong)] bg-[var(--surface-charcoal-elevated)] text-[var(--surface-milky)]"
              : "border-[var(--rule-light-strong)] bg-[var(--surface-milky-deep)] text-[var(--ink-primary)]"
          )}
        >
          {/* Minimal structural corner markers denoting an uncaptured screenshot frame */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-dashed border-[var(--accent-forest)]/40 rounded-[6px]" />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <span
              className={cn(
                "type-meta",
                surface === "dark" ? "text-[var(--ink-forest-dark)]" : "text-[var(--ink-forest-light)]"
              )}
            >
              {props.label}
            </span>
            {props.meta && (
              <span
                className={cn(
                  "text-xs font-medium",
                  surface === "dark" ? "text-[var(--ink-inverse-muted)]" : "text-[var(--ink-muted)]"
                )}
              >
                {props.meta}
              </span>
            )}
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center">
            {props.iconSrc && (
              <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-[var(--surface-milky)]/95 p-2 shadow-sm">
                <Image
                  src={props.iconSrc}
                  alt={props.iconAlt ?? ""}
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
              </div>
            )}
            <p
              className={cn(
                "max-w-[42ch] text-sm leading-relaxed",
                surface === "dark" ? "text-[var(--ink-inverse-muted)]" : "text-[var(--ink-muted)]"
              )}
            >
              {props.caption}
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.08em]">
            <span className={surface === "dark" ? "text-[var(--ink-inverse-muted)]" : "text-[var(--ink-muted)]"}>
              No fabricated mockup
            </span>
            <span className={surface === "dark" ? "text-[var(--ink-forest-dark)]" : "text-[var(--ink-forest-light)]"}>
              Real asset pending
            </span>
          </div>
        </div>
      </figure>
    );
  }

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer || reducedMotion || !imgWrapRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    imgWrapRef.current.style.transform = `scale(1.035) translate3d(${(-px * 10).toFixed(2)}px, ${(-py * 8).toFixed(2)}px, 0)`;
  };

  const handleLeave = () => {
    if (!imgWrapRef.current) return;
    imgWrapRef.current.style.transform = "scale(1) translate3d(0px, 0px, 0px)";
  };

  return (
    <figure className={cn("w-full", props.className)}>
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(
          "relative w-full overflow-hidden rounded-[var(--radius-media)]",
          aspectClass,
          surface === "dark"
            ? "media-frame-outline-dark bg-[var(--surface-charcoal-elevated)]"
            : "media-frame-outline-light bg-[var(--surface-milky-deep)]",
          props.elevated && (surface === "dark" ? "shadow-[var(--shadow-panel-dark)]" : "shadow-[var(--shadow-nav-light)]")
        )}
      >
        <div
          ref={imgWrapRef}
          className="h-full w-full transition-transform duration-500 [transition-timing-function:var(--ease-decel)] will-change-transform"
        >
          <Image
            src={props.src}
            alt={props.alt}
            width={props.width}
            height={props.height}
            priority={props.priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 50vw"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
      {props.caption && (
        <figcaption
          className={cn(
            "mt-3 text-xs leading-relaxed",
            surface === "dark" ? "text-[var(--ink-inverse-muted)]" : "text-[var(--ink-muted)]"
          )}
        >
          {props.caption}
        </figcaption>
      )}
    </figure>
  );
}
