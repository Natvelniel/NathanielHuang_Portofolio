"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface RoomStop {
  at: number;
  rgb: [number, number, number];
  glow1: [number, number];
  glow2: [number, number];
  beamAngle: number;
  beamX: number;
}

// Continuous Cool Titanium Monochrome atmospheric journey (0% -> 100% scroll)
const ROOM_STOPS: RoomStop[] = [
  { at: 0.0, rgb: [7, 8, 10], glow1: [72, 28], glow2: [18, 76], beamAngle: -25, beamX: 16 }, // Hero Obsidian
  { at: 0.16, rgb: [11, 13, 16], glow1: [26, 34], glow2: [78, 70], beamAngle: -16, beamX: -10 }, // About Cool Charcoal
  { at: 0.36, rgb: [8, 12, 16], glow1: [72, 30], glow2: [22, 72], beamAngle: -22, beamX: 12 }, // Vecta Cold Steel-Black
  { at: 0.56, rgb: [15, 15, 16], glow1: [34, 36], glow2: [76, 66], beamAngle: -14, beamX: -12 }, // Patawi Gallery Charcoal
  { at: 0.72, rgb: [11, 13, 16], glow1: [68, 26], glow2: [24, 74], beamAngle: -20, beamX: 8 }, // Expertise Matte Graphite
  { at: 0.85, rgb: [8, 9, 11], glow1: [28, 32], glow2: [74, 70], beamAngle: -15, beamX: -6 }, // Experience Obsidian Spine
  { at: 0.94, rgb: [7, 8, 10], glow1: [64, 34], glow2: [24, 68], beamAngle: -22, beamX: 10 }, // Beyond Code Deep Gallery
  { at: 1.0, rgb: [6, 7, 9], glow1: [32, 32], glow2: [72, 62], beamAngle: -18, beamX: 0 }, // Contact Void Obsidian
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sampleStops(progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  for (let i = 0; i < ROOM_STOPS.length - 1; i++) {
    const cur = ROOM_STOPS[i];
    const next = ROOM_STOPS[i + 1];
    if (p >= cur.at && p <= next.at) {
      const span = Math.max(0.0001, next.at - cur.at);
      const t = (p - cur.at) / span;
      const st = t * t * (3 - 2 * t);
      return {
        r: Math.round(lerp(cur.rgb[0], next.rgb[0], st)),
        g: Math.round(lerp(cur.rgb[1], next.rgb[1], st)),
        b: Math.round(lerp(cur.rgb[2], next.rgb[2], st)),
        g1x: lerp(cur.glow1[0], next.glow1[0], st),
        g1y: lerp(cur.glow1[1], next.glow1[1], st),
        g2x: lerp(cur.glow2[0], next.glow2[0], st),
        g2y: lerp(cur.glow2[1], next.glow2[1], st),
        beamAngle: lerp(cur.beamAngle, next.beamAngle, st),
        beamX: lerp(cur.beamX, next.beamX, st),
      };
    }
  }
  const last = ROOM_STOPS[ROOM_STOPS.length - 1];
  return {
    r: last.rgb[0],
    g: last.rgb[1],
    b: last.rgb[2],
    g1x: last.glow1[0],
    g1y: last.glow1[1],
    g2x: last.glow2[0],
    g2y: last.glow2[1],
    beamAngle: last.beamAngle,
    beamX: last.beamX,
  };
}

export function LivingCanvas() {
  const baseRef = useRef<HTMLDivElement>(null);
  const glow1Ref = useRef<HTMLDivElement>(null);
  const glow2Ref = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const beamSecondaryRef = useRef<HTMLDivElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
    ).matches;

    let rafId = 0;

    function updateCanvas() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      const s = sampleStops(prefersReduced ? 0 : ratio);

      if (baseRef.current) {
        baseRef.current.style.backgroundColor = `rgb(${s.r}, ${s.g}, ${s.b})`;
      }
      if (glow1Ref.current) {
        glow1Ref.current.style.transform = `translate3d(${s.g1x - 50}vw, ${s.g1y - 50}vh, 0)`;
      }
      if (glow2Ref.current) {
        glow2Ref.current.style.transform = `translate3d(${s.g2x - 50}vw, ${s.g2y - 50}vh, 0)`;
      }
      if (beamRef.current) {
        beamRef.current.style.transform = `translate3d(${s.beamX}vw, 0, 0) rotate(${s.beamAngle}deg)`;
      }
      if (beamSecondaryRef.current) {
        beamSecondaryRef.current.style.transform = `translate3d(${-s.beamX * 0.7}vw, 0, 0) rotate(${s.beamAngle + 9}deg)`;
      }
      rafId = 0;
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(updateCanvas);
    }

    updateCanvas();
    if (!prefersReduced) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }

    // Interactive Studio Cursor Torch (slow luxury trailing glow)
    let cleanupTorch: (() => void) | null = null;
    if (!prefersReduced && finePointer && torchRef.current) {
      const torch = torchRef.current;
      const tx = gsap.quickTo(torch, "x", { duration: 1.35, ease: "power3.out" });
      const ty = gsap.quickTo(torch, "y", { duration: 1.35, ease: "power3.out" });
      let shown = false;

      const onMove = (e: PointerEvent) => {
        if (!shown) {
          shown = true;
          gsap.set(torch, { x: e.clientX, y: e.clientY, opacity: 1 });
        }
        tx(e.clientX);
        ty(e.clientY);
      };
      const onLeave = () => {
        shown = false;
        gsap.to(torch, { opacity: 0, duration: 0.6 });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      cleanupTorch = () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      cleanupTorch?.();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base continuously interpolated room wash */}
      <div
        ref={baseRef}
        className="absolute inset-0"
        style={{ backgroundColor: "#07080a" }}
      />

      {/* Overhead Cinematic Studio Key-Light Wash (sculpts top horizon) */}
      <div
        className="ambient-breathe-slow absolute inset-x-0 top-0 h-[55vh]"
        style={{
          background:
            "radial-gradient(ellipse 76% 62% at 50% -10%, rgba(220, 228, 238, 0.14) 0%, rgba(146, 156, 170, 0.045) 48%, transparent 80%)",
        }}
      />

      {/* Layer 1A: Primary Volumetric Diagonal Studio God-Ray */}
      <div
        ref={beamRef}
        className="absolute -top-[34vh] left-[18vw] h-[175vh] w-[44vw] min-w-[360px] max-w-[720px] will-change-transform"
        style={{ transform: "translate3d(16vw, 0, 0) rotate(-25deg)" }}
      >
        <div
          className="ambient-beam-drift h-full w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(200, 208, 220, 0.055) 32%, rgba(245, 247, 250, 0.105) 50%, rgba(200, 208, 220, 0.045) 68%, transparent 100%)",
            filter: "blur(46px)",
          }}
        />
      </div>

      {/* Layer 1B: Secondary Narrow Crisp Rim-Light Shaft */}
      <div
        ref={beamSecondaryRef}
        className="absolute -top-[30vh] right-[14vw] h-[165vh] w-[22vw] min-w-[200px] max-w-[360px] will-change-transform"
        style={{ transform: "translate3d(-11vw, 0, 0) rotate(-16deg)" }}
      >
        <div
          className="ambient-beam-drift-alt h-full w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(168, 184, 204, 0.05) 40%, rgba(235, 240, 248, 0.085) 52%, transparent 100%)",
            filter: "blur(32px)",
          }}
        />
      </div>

      {/* Layer 2A: Drifting Cool Titanium Primary Studio Spotlight */}
      <div
        ref={glow1Ref}
        className="absolute left-1/2 top-1/2 h-[74vmax] w-[74vmax] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
      >
        <div
          className="ambient-breathe-slow h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(220, 228, 238, 0.15) 0%, rgba(148, 158, 172, 0.055) 36%, transparent 66%)",
          }}
        />
      </div>

      {/* Layer 2B: Secondary Cool Steel Atmospheric Counter-Light */}
      <div
        ref={glow2Ref}
        className="absolute left-1/2 top-1/2 h-[62vmax] w-[62vmax] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
      >
        <div
          className="ambient-breathe-alt h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(138, 158, 184, 0.11) 0%, rgba(72, 84, 102, 0.035) 40%, transparent 66%)",
          }}
        />
      </div>

      {/* Layer 3: Interactive Pointer-Trailing Ambient Torch (Desktop Only) */}
      <div
        ref={torchRef}
        className="hidden lg:block absolute left-0 top-0 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(226, 232, 242, 0.1) 0%, rgba(180, 192, 208, 0.035) 36%, transparent 66%)",
        }}
      />

      {/* Subtle Architectural Outer Frame Margin Rails & Center Guide */}
      <div className="mx-auto hidden h-full max-w-[1440px] border-x border-[rgba(200,205,212,0.055)] xl:block" />

      {/* Soft Cinematic Lens Vignette (deepens extreme edges so center studio light pops) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 78% at 50% 48%, transparent 52%, rgba(3, 4, 5, 0.56) 100%)",
        }}
      />

      {/* Ultra-subtle Monochrome Architectural Film Grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.034] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="titanium-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#titanium-grain)" />
      </svg>
    </div>
  );
}
