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
        finePointer:
          "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop, finePointer } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          finePointer: boolean;
        };
        const cleanups: Array<() => void> = [];

        // === CHAPTER 01: 4-BEAT CINEMATIC HERO OPENING TIMELINE ===
        const heroLinePrimary = root.querySelector<HTMLElement>(
          '[data-hero-line="primary"]',
        );
        const heroLineSerif = root.querySelector<HTMLElement>(
          '[data-hero-line="serif"]',
        );
        const heroRule = root.querySelector<HTMLElement>("[data-hero-rule]");
        const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
        const heroCtas = root.querySelectorAll<HTMLElement>("[data-hero-cta]");
        const heroPlateWrap = root.querySelector<HTMLElement>("[data-hero-plate]");
        const heroPlateImg = root.querySelector<HTMLElement>("[data-hero-plate-img]");
        const heroVeil = root.querySelector<HTMLElement>("[data-hero-veil]");
        const heroTilt = root.querySelector<HTMLElement>("[data-hero-tilt]");
        const heroSheen = root.querySelector<HTMLElement>("[data-hero-sheen]");
        const heroRailRule = root.querySelector<HTMLElement>("[data-hero-rail-rule]");
        const railSteps = root.querySelectorAll<HTMLElement>("[data-rail-step]");
        const navBar = document.querySelector<HTMLElement>("[data-nav-bar]");
        const chapterTicks = document.querySelectorAll<HTMLElement>("[data-chapter-tick]");

        const introTl = gsap.timeline({ delay: 0.1 });

        // Beat 1: Calm stage frame arrives first while photograph remains hidden
        if (heroPlateWrap) {
          introTl.fromTo(
            heroPlateWrap,
            { opacity: 0.25 },
            {
              opacity: 1,
              duration: 0.9,
              ease: "power2.out",
              clearProps: "opacity",
            },
            0,
          );
        }

        // Beat 2: Unhurried shutter veil lifts calmly (2.1s)
        if (heroVeil) {
          introTl.fromTo(
            heroVeil,
            { yPercent: 0 },
            {
              yPercent: -102,
              duration: 2.1,
              ease: "power3.inOut",
            },
            0.35,
          );
        }

        // Beat 3: Luxury darkroom emergence from true absence (2.3s fade + 2.75s dolly settle)
        if (heroPlateImg) {
          heroPlateImg.style.willChange = "transform, opacity";
          introTl.fromTo(
            heroPlateImg,
            { opacity: 0, filter: "brightness(0.28)" },
            {
              opacity: 1,
              filter: "brightness(1)",
              duration: 2.3,
              ease: "sine.inOut",
              clearProps: "filter",
            },
            0.3,
          );
          introTl.fromTo(
            heroPlateImg,
            { scale: 1.2 },
            {
              scale: 1.03,
              duration: 2.75,
              ease: "power2.out",
              onComplete: () => {
                heroPlateImg.style.willChange = "transform";
                if (!desktop) return;
                gsap.to(heroPlateImg, {
                  yPercent: 14,
                  scale: 1.11,
                  ease: "none",
                  scrollTrigger: {
                    trigger: "#top",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.25,
                  },
                });
              },
            },
            0.3,
          );
        }

        // Beat 4: Headline mask rise & italic serif tracking bloom paced calmly beside photo
        if (heroLinePrimary) {
          introTl.fromTo(
            heroLinePrimary,
            { yPercent: 118, rotation: 1.8 },
            {
              yPercent: 0,
              rotation: 0,
              duration: 1.35,
              ease: "expo.out",
              clearProps: "transform",
            },
            0.58,
          );
        }
        if (heroLineSerif) {
          introTl.fromTo(
            heroLineSerif,
            { yPercent: 115, letterSpacing: "0.06em", opacity: 0.15 },
            {
              yPercent: 0,
              letterSpacing: "-0.015em",
              opacity: 1,
              duration: 1.55,
              ease: "expo.out",
              clearProps: "transform,letterSpacing,opacity",
            },
            0.78,
          );
        }

        // Beat 5: Architectural rule, identity, CTAs, navbar & ticks settle quietly
        if (heroRule) {
          introTl.fromTo(
            heroRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: "power4.out",
              clearProps: "transform",
            },
            1.05,
          );
        }
        if (heroItems.length > 0) {
          introTl.fromTo(
            heroItems,
            { y: desktop ? 22 : 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.05,
              stagger: 0.11,
              ease: "expo.out",
              clearProps: "transform,opacity",
            },
            1.18,
          );
        }
        if (heroCtas.length > 0) {
          introTl.fromTo(
            heroCtas,
            { y: 18, scale: 0.96, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.95,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            1.45,
          );
        }

        if (navBar) {
          introTl.fromTo(
            navBar,
            { y: -18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            1.3,
          );
        }
        if (heroRailRule) {
          introTl.fromTo(
            heroRailRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.15,
              ease: "power4.out",
              clearProps: "transform",
            },
            1.38,
          );
        }
        if (railSteps.length > 0) {
          introTl.fromTo(
            railSteps,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: "expo.out",
              clearProps: "transform,opacity",
            },
            1.5,
          );
        }
        if (desktop && chapterTicks.length > 0) {
          introTl.fromTo(
            chapterTicks,
            { x: 16, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.05,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            1.6,
          );
        }

        // Slow velvet Hero recede as About sheet glides over it
        const heroStage = root.querySelector<HTMLElement>("[data-hero-stage]");
        if (heroStage && desktop) {
          gsap.to(heroStage, {
            scale: 0.91,
            yPercent: 12,
            opacity: 0.35,
            transformOrigin: "center top",
            ease: "none",
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              end: "bottom top",
              scrub: 1.35,
            },
          });
        }

        // Pointer-reactive physical depth & raking sheen on Hero concrete plate
        if (finePointer && heroTilt && heroPlateWrap) {
          const rx = gsap.quickTo(heroPlateWrap, "rotationX", {
            duration: 1.05,
            ease: "power3.out",
          });
          const ry = gsap.quickTo(heroPlateWrap, "rotationY", {
            duration: 1.05,
            ease: "power3.out",
          });
          const tx = gsap.quickTo(heroPlateWrap, "x", {
            duration: 1.05,
            ease: "power3.out",
          });
          const ty = gsap.quickTo(heroPlateWrap, "y", {
            duration: 1.05,
            ease: "power3.out",
          });
          const sx = heroSheen
            ? gsap.quickTo(heroSheen, "xPercent", {
                duration: 1.1,
                ease: "power3.out",
              })
            : null;

          const heroSection = root.querySelector<HTMLElement>("#top");
          const onMove = (e: PointerEvent) => {
            const rect = heroTilt.getBoundingClientRect();
            const nx = Math.max(
              -1,
              Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.45)),
            );
            const ny = Math.max(
              -1,
              Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight * 0.45)),
            );
            ry(nx * 4.2);
            rx(-ny * 3.6);
            tx(nx * 14);
            ty(ny * 10);
            if (sx) sx(nx * 24);
          };
          const onLeave = () => {
            rx(0);
            ry(0);
            tx(0);
            ty(0);
            if (sx) sx(0);
          };

          heroSection?.addEventListener("pointermove", onMove, { passive: true });
          heroSection?.addEventListener("pointerleave", onLeave, { passive: true });
          cleanups.push(() => {
            heroSection?.removeEventListener("pointermove", onMove);
            heroSection?.removeEventListener("pointerleave", onLeave);
          });
        }

        // Magnetic primary buttons (smooth weighted pull)
        if (finePointer) {
          root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
            const mx = gsap.quickTo(el, "x", { duration: 0.65, ease: "power3.out" });
            const my = gsap.quickTo(el, "y", { duration: 0.65, ease: "power3.out" });

            const onEnterMove = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              const dx = e.clientX - (r.left + r.width / 2);
              const dy = e.clientY - (r.top + r.height / 2);
              mx(Math.max(-10, Math.min(10, dx * 0.28)));
              my(Math.max(-8, Math.min(8, dy * 0.28)));
            };
            const onLeave = () => {
              mx(0);
              my(0);
            };
            el.addEventListener("pointermove", onEnterMove, { passive: true });
            el.addEventListener("pointerleave", onLeave, { passive: true });
            cleanups.push(() => {
              el.removeEventListener("pointermove", onEnterMove);
              el.removeEventListener("pointerleave", onLeave);
            });
          });
        }

        // (Hero philosophy rail now choreographed inside introTl Beat 4)

        // === LAYER 0: Ambient drifting background typography ===
        if (desktop) {
          root
            .querySelectorAll<HTMLElement>("[data-ambient-word]")
            .forEach((word, index) => {
              word.style.willChange = "transform";
              gsap.fromTo(
                word,
                { xPercent: index % 2 === 0 ? -10 : 10, y: -60 },
                {
                  xPercent: index % 2 === 0 ? 10 : -10,
                  y: 60,
                  ease: "none",
                  scrollTrigger: {
                    trigger: word.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.4,
                  },
                },
              );
            });
        }

        // === INTERLUDE: Opposing kinetic ribbon + velocity skew ===
        const interludeTop = root.querySelector<HTMLElement>("[data-interlude-top]");
        const interludeBottom = root.querySelector<HTMLElement>("[data-interlude-bottom]");
        if (interludeTop) {
          interludeTop.style.willChange = "transform";
          gsap.fromTo(
            interludeTop,
            { xPercent: desktop ? 5 : 2 },
            {
              xPercent: desktop ? -28 : -20,
              ease: "none",
              scrollTrigger: {
                trigger: interludeTop.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.25,
              },
            },
          );
        }
        if (interludeBottom) {
          interludeBottom.style.willChange = "transform";
          gsap.fromTo(
            interludeBottom,
            { xPercent: desktop ? -26 : -18 },
            {
              xPercent: desktop ? 6 : 2,
              ease: "none",
              scrollTrigger: {
                trigger: interludeBottom.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.25,
              },
            },
          );
        }

        if (desktop && interludeTop && interludeBottom) {
          const skewTop = gsap.quickTo(interludeTop, "skewX", {
            duration: 0.75,
            ease: "power3.out",
          });
          const skewBottom = gsap.quickTo(interludeBottom, "skewX", {
            duration: 0.75,
            ease: "power3.out",
          });
          let resetTimer = 0;
          ScrollTrigger.create({
            trigger: interludeTop.parentElement,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const v = Math.max(-4.5, Math.min(4.5, self.getVelocity() / 460));
              skewTop(-v);
              skewBottom(v);
              window.clearTimeout(resetTimer);
              resetTimer = window.setTimeout(() => {
                skewTop(0);
                skewBottom(0);
              }, 140);
            },
          });
          cleanups.push(() => window.clearTimeout(resetTimer));
        }

        // === DISTINCT PER-ELEMENT VARIED SIGNATURES (No monotonous uniform fade!) ===

        // Signature A: Horizontal drifts (left / right alternating)
        root.querySelectorAll<HTMLElement>('[data-motion="drift-left"]').forEach((el) => {
          gsap.fromTo(
            el,
            { x: desktop ? -32 : -14, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                end: "top 66%",
                scrub: desktop ? 1.3 : 0.65,
              },
            },
          );
        });

        root.querySelectorAll<HTMLElement>('[data-motion="drift-right"]').forEach((el) => {
          gsap.fromTo(
            el,
            { x: desktop ? 32 : 14, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                end: "top 66%",
                scrub: desktop ? 1.3 : 0.65,
              },
            },
          );
        });

        // Signature B: Wider editorial glides for Selected Works copy blocks
        root.querySelectorAll<HTMLElement>('[data-motion="glide-left"]').forEach((el) => {
          gsap.fromTo(
            el,
            { x: desktop ? -46 : -16, opacity: 0.18 },
            {
              x: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                end: "top 62%",
                scrub: desktop ? 1.4 : 0.65,
              },
            },
          );
        });

        root.querySelectorAll<HTMLElement>('[data-motion="glide-right"]').forEach((el) => {
          gsap.fromTo(
            el,
            { x: desktop ? 46 : 16, opacity: 0.18 },
            {
              x: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                end: "top 62%",
                scrub: desktop ? 1.4 : 0.65,
              },
            },
          );
        });

        // Signature C: Quiet minimal archival fade (Certifications & calm anchors)
        root.querySelectorAll<HTMLElement>('[data-motion="calm-fade"]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.22 },
            {
              opacity: 1,
              ease: "power1.out",
              scrollTrigger: {
                trigger: el,
                start: "top 97%",
                end: "top 72%",
                scrub: 1.1,
              },
            },
          );
        });

        // Signature D: Aperture expansion on Selected Works & Beyond Code
        if (desktop) {
          root
            .querySelectorAll<HTMLElement>("[data-aperture-section]")
            .forEach((el) => {
              gsap.fromTo(
                el,
                { clipPath: "inset(0% 6% 0% 6%)", scale: 0.955, y: 32 },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  scale: 1,
                  y: 0,
                  transformOrigin: "center top",
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 98%",
                    end: "top 30%",
                    scrub: 1.4,
                  },
                },
              );
            });
        }

        // (Selected Works now drives its own pinned horizontal #091c1a -> #2c1810 transition)

        // Signature F: 3-speed column drift parallax
        if (desktop) {
          root.querySelectorAll<HTMLElement>("[data-column-drift]").forEach((el) => {
            const base = Number(el.dataset.columnDrift || "16");
            const dist = Math.round(base * 2.2);
            gsap.fromTo(
              el,
              { y: dist },
              {
                y: -dist,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.3,
                },
              },
            );
          });
        }

        // Signature G: Word-by-word scrubbed reading illumination (About)
        const readBlock = root.querySelector<HTMLElement>("[data-read-illuminate]");
        if (readBlock && desktop) {
          const words = readBlock.querySelectorAll<HTMLElement>("[data-read-word]");
          if (words.length > 0) {
            gsap.fromTo(
              words,
              { opacity: 0.2 },
              {
                opacity: 1,
                stagger: 0.11,
                ease: "none",
                scrollTrigger: {
                  trigger: readBlock,
                  start: "top 88%",
                  end: "bottom 42%",
                  scrub: 1.25,
                },
              },
            );
          }
        }

        // Signature H: Serif letter-spacing & soft focus settle (Beyond Code quote)
        root.querySelectorAll<HTMLElement>("[data-tracking-settle]").forEach((el) => {
          gsap.fromTo(
            el,
            { letterSpacing: "0.045em", opacity: 0.25 },
            {
              letterSpacing: "-0.015em",
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 95%",
                end: "top 64%",
                scrub: desktop ? 1.45 : 0.7,
              },
            },
          );
        });

        // Split-line masked heading glides
        root.querySelectorAll<HTMLElement>("[data-split-line]").forEach((line) => {
          gsap.fromTo(
            line,
            { yPercent: 100 },
            {
              yPercent: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: line.parentElement ?? line,
                start: "top 98%",
                end: "top 68%",
                scrub: desktop ? 1.3 : 0.65,
              },
            },
          );
        });

        // Remaining generic scroll-reveal (kept subtle & slow)
        root.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: desktop ? 32 : 18, opacity: 0.18 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 98%",
                end: "top 68%",
                scrub: desktop ? 1.25 : 0.6,
              },
            },
          );
        });

        // Hairline drafting rule draws (slow Swiss ink line!)
        root.querySelectorAll<HTMLElement>("[data-draw-rule]").forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: rule,
                start: "top 96%",
                end: "top 64%",
                scrub: 1.3,
              },
            },
          );
        });

        // Expertise diagonal left-sweep wave
        root.querySelectorAll<HTMLElement>("[data-stagger-group]").forEach((group) => {
          const skills = group.querySelectorAll<HTMLElement>("[data-skill-sweep]");
          if (skills.length > 0) {
            gsap.fromTo(
              skills,
              { x: desktop ? -24 : -10, opacity: 0.2 },
              {
                x: 0,
                opacity: 1,
                stagger: 0.08,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: group,
                  start: "top 96%",
                  end: "top 54%",
                  scrub: desktop ? 1.25 : 0.6,
                },
              },
            );
            return;
          }

          const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
          if (items.length === 0) return;
          gsap.fromTo(
            items,
            { y: desktop ? 24 : 12, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: group,
                start: "top 96%",
                end: "top 56%",
                scrub: desktop ? 1.2 : 0.55,
              },
            },
          );
        });

        // Signature I: 3-way directional shutter wipes on Patawi bags (left / up / right!)
        root.querySelectorAll<HTMLElement>("[data-shutter-dir]").forEach((el) => {
          const dir = el.dataset.shutterDir;
          const startClip =
            dir === "left"
              ? "inset(0% 34% 0% 0%)"
              : dir === "right"
                ? "inset(0% 0% 0% 34%)"
                : "inset(30% 0% 0% 0%)";

          gsap.fromTo(
            el,
            { clipPath: startClip },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 97%",
                end: "top 58%",
                scrub: desktop ? 1.35 : 0.65,
              },
            },
          );

          const img = el.querySelector("img");
          if (img && desktop) {
            gsap.fromTo(
              img,
              { scale: 1.2 },
              {
                scale: 1.02,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.35,
                },
              },
            );
          }
        });

        // Counter-directional multi-layer parallax on Patawi packaging trio
        if (desktop) {
          root
            .querySelectorAll<HTMLElement>("[data-parallax-depth]")
            .forEach((el) => {
              const shift = Number(el.dataset.parallaxDepth || "20") * 1.85;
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
                    scrub: 1.25,
                  },
                },
              );
            });
        }

        // Progressive Experience vertical spine + dot bloom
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
                start: "top 80%",
                end: "bottom 50%",
                scrub: 1.2,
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

        // (Vecta inspector uses smooth CSS grid accordion inside horizontal slide)

        return () => {
          cleanups.forEach((fn) => fn());
        };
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
          { yPercent: 112, rotation: 1.2 },
          {
            yPercent: 0,
            rotation: 0,
            duration: 1.25,
            ease: "expo.out",
            clearProps: "transform",
          },
        );
      }

      const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            delay: 0.18,
            stagger: 0.08,
            ease: "expo.out",
            clearProps: "transform,opacity",
          },
        );
      }

      root.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((el, idx) => {
        gsap.fromTo(
          el,
          { x: idx % 2 === 0 ? -18 : 18, opacity: 0.2 },
          {
            x: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 97%",
              end: "top 70%",
              scrub: 1.25,
            },
          },
        );
      });

      root.querySelectorAll<HTMLElement>("[data-shutter-reveal]").forEach((el, idx) => {
        const startClip =
          idx === 0
            ? "inset(0% 30% 0% 0%)"
            : idx === 2
              ? "inset(0% 0% 0% 30%)"
              : "inset(28% 0% 0% 0%)";
        gsap.fromTo(
          el,
          { clipPath: startClip },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 98%",
              end: "top 60%",
              scrub: 1.35,
            },
          },
        );
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
