"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HomeMotionScope({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
        };

        // 1. Snappy kinetic masked headline reveal
        const lineTargets = root.querySelectorAll<HTMLElement>("[data-hero-line]");
        if (lineTargets.length > 0) {
          gsap.fromTo(
            lineTargets,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.6,
              stagger: 0.06,
              ease: "power4.out",
              clearProps: "transform",
            },
          );
        }

        // Supporting metadata & CTA staggered lift
        const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
        if (heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { y: desktop ? 16 : 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              delay: 0.08,
              stagger: 0.045,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        }

        // Concrete plate shutter wipe + gentle scroll parallax
        const heroPlateWrap = root.querySelector<HTMLElement>("[data-hero-plate]");
        const heroPlateImg = root.querySelector<HTMLElement>("[data-hero-plate-img]");
        if (heroPlateWrap) {
          gsap.fromTo(
            heroPlateWrap,
            { clipPath: "inset(10% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.72,
              ease: "power4.out",
              clearProps: "clipPath",
            },
          );
        }
        if (heroPlateImg && desktop) {
          gsap.fromTo(
            heroPlateImg,
            { scale: 1.09 },
            {
              scale: 1,
              duration: 0.85,
              ease: "power4.out",
              onComplete: () => {
                gsap.to(heroPlateImg, {
                  yPercent: 9,
                  scale: 1.07,
                  ease: "none",
                  scrollTrigger: {
                    trigger: "#top",
                    start: "top top",
                    end: "bottom top",
                    scrub: 0.35,
                  },
                });
              },
            },
          );
        }

        // Hero bottom philosophy rail sweep
        const railSteps = root.querySelectorAll<HTMLElement>("[data-rail-step]");
        if (railSteps.length > 0) {
          gsap.fromTo(
            railSteps,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              delay: 0.16,
              stagger: 0.035,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        }

        // 2. Non-destructive scroll-triggered reveals (visible until onEnter fires)
        root.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                el,
                { y: desktop ? 22 : 12, opacity: 0.3 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.56,
                  ease: "power4.out",
                  clearProps: "transform,opacity",
                },
              );
            },
          });
        });

        // Horizontal hairline rule draws
        root.querySelectorAll<HTMLElement>("[data-draw-rule]").forEach((rule) => {
          ScrollTrigger.create({
            trigger: rule,
            start: "top 94%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                rule,
                { scaleX: 0, transformOrigin: "left center" },
                {
                  scaleX: 1,
                  duration: 0.65,
                  ease: "power4.out",
                  clearProps: "transform",
                },
              );
            },
          });
        });

        // Staggered children groups
        root.querySelectorAll<HTMLElement>("[data-stagger-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
          if (items.length === 0) return;
          ScrollTrigger.create({
            trigger: group,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                items,
                { y: desktop ? 18 : 10, opacity: 0.35 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.48,
                  stagger: 0.045,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
          });
        });

        // Project shutter wipe reveals
        root.querySelectorAll<HTMLElement>("[data-shutter-reveal]").forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                el,
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.64,
                  delay: (idx % 3) * 0.06,
                  ease: "power4.out",
                  clearProps: "clipPath",
                },
              );
            },
          });
        });

        // Counter-directional multi-layer parallax on Patawi packaging trio
        if (desktop) {
          root
            .querySelectorAll<HTMLElement>("[data-parallax-depth]")
            .forEach((el) => {
              const shift = Number(el.dataset.parallaxDepth || "18");
              gsap.fromTo(
                el,
                { y: -shift },
                {
                  y: shift,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.35,
                  },
                },
              );
            });
        }

        // Progressive vertical spine + active milestone dots
        const spine = root.querySelector<HTMLElement>("[data-experience-spine]");
        if (spine) {
          gsap.fromTo(
            spine,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: "top center",
              ease: "none",
              scrollTrigger: {
                trigger: spine.parentElement,
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.3,
              },
            },
          );
        }

        root.querySelectorAll<HTMLElement>("[data-timeline-dot]").forEach((dot) => {
          ScrollTrigger.create({
            trigger: dot,
            start: "top 68%",
            onEnter: () => dot.setAttribute("data-active", "true"),
            onLeaveBack: () => dot.setAttribute("data-active", "false"),
          });
        });

        // Vecta architecture nodes sequential reveal
        const vectaDiagram = root.querySelector<HTMLElement>("[data-vecta-diagram]");
        if (vectaDiagram) {
          const nodes = vectaDiagram.querySelectorAll<HTMLElement>("[data-vecta-node]");
          ScrollTrigger.create({
            trigger: vectaDiagram,
            start: "top 86%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                nodes,
                { x: -14, opacity: 0.3 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.44,
                  stagger: 0.08,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
          });
        }
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}

export function CaseStudyMotionScope({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const heroLines = root.querySelectorAll<HTMLElement>("[data-hero-line]");
      if (heroLines.length > 0) {
        gsap.fromTo(
          heroLines,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.56,
            ease: "power4.out",
            clearProps: "transform",
          },
        );
      }

      const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.46,
            delay: 0.06,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      }

      root.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { y: 20, opacity: 0.3 },
              {
                y: 0,
                opacity: 1,
                duration: 0.52,
                ease: "power4.out",
                clearProps: "transform,opacity",
              },
            );
          },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-shutter-reveal]").forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.62,
                delay: (idx % 3) * 0.06,
                ease: "power4.out",
                clearProps: "clipPath",
              },
            );
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
