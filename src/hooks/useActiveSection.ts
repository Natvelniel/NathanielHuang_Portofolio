"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/profile";

export interface ActiveSectionState {
  activeId: string;
  navSurface: "light" | "dark";
}

export function useActiveSection(): ActiveSectionState {
  const [state, setState] = useState<ActiveSectionState>({
    activeId: "hero",
    navSurface: "light",
  });

  useEffect(() => {
    const sections = [
      document.getElementById("hero"),
      ...NAV_ITEMS.map((item) => document.getElementById(item.id)),
    ].filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const resolveSurface = () => {
      if (window.scrollY < 48) {
        setState((prev) =>
          prev.activeId === "hero" && prev.navSurface === "light"
            ? prev
            : { activeId: "hero", navSurface: "light" }
        );
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      // Sample exact pill midpoint for background contrast parity
      const surfaceProbeY = 44;
      let navSurface: "light" | "dark" = nearBottom ? "dark" : "light";
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= surfaceProbeY && rect.bottom > surfaceProbeY) {
          navSurface = section.dataset.surface === "dark" ? "dark" : "light";
          break;
        }
      }

      // Sample reading focus band for active navigation item
      const activeProbeY = Math.min(window.innerHeight * 0.34, 280);
      let currentId = nearBottom ? "contact" : "hero";
      if (!nearBottom) {
        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= activeProbeY && rect.bottom > activeProbeY) {
            currentId = section.id;
            break;
          }
        }
      }

      setState((prev) =>
        prev.activeId === currentId && prev.navSurface === navSurface
          ? prev
          : { activeId: currentId, navSurface }
      );
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        resolveSurface();
      });
    };

    resolveSurface();
    const timer = window.setTimeout(resolveSurface, 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return state;
}
