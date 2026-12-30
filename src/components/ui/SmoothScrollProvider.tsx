"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToTopImmediate: () => void;
  scrollToY: (y: number, duration?: number) => void;
  scrollToHash: (id: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTopImmediate: () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  },
  scrollToY: (y: number) => {
    window.scrollTo({ top: y, behavior: "smooth" });
  },
  scrollToHash: (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  },
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    // Luxury unhurried cinema inertia (0.068 lerp = weighted liquid silk)
    const lenis = new Lenis({
      lerp: 0.068,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.85,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      const id = href.slice(hashIndex + 1);
      if (!id) return;
      const isSamePage =
        href.startsWith("#") || window.location.pathname === "/";
      if (!isSamePage) return;
      const el = document.getElementById(id);
      if (!el) return;

      event.preventDefault();
      // Offset -84px guarantees anchored headings always clear the floating navbar
      lenis.scrollTo(el, { duration: 1.4, offset: -84 });
      window.history.replaceState(null, "", `#${id}`);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTopImmediate = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  const scrollToY = (y: number, duration = 1.25) => {
    const target = Math.max(0, y);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration, force: true });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  const scrollToHash = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4, offset: -84 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SmoothScrollContext.Provider
      value={{ scrollToTopImmediate, scrollToY, scrollToHash }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
