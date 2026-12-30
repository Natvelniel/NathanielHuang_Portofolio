"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    let cancelled = false;
    const refresh = () => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    const onLoad = () => refresh();
    window.addEventListener("load", onLoad);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => refresh();
    mq.addEventListener("change", onMotionChange);

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <>{children}</>;
}
