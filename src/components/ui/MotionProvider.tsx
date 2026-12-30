"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MOTION_DISTANCE,
  MOTION_EASE,
  SCROLL_START,
  SHIFT_ZONES,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HomeMotionScope({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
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
        const distScale = desktop ? 1 : MOTION_DISTANCE.mobileScale;
        const cleanups: Array<() => void> = [];

        // ============================================================
        // LAYER 1A: VARIED CINEMATIC HERO OPENING ("Muncul dari Sesuatu", ~1.85s)
        // ============================================================
        const heroCopy = root.querySelector<HTMLElement>("[data-hero-copy]");
        const heroWords = root.querySelectorAll<HTMLElement>("[data-hero-word]");
        const heroSerif = root.querySelector<HTMLElement>("[data-hero-serif]");
        const heroRule = root.querySelector<HTMLElement>("[data-hero-rule]");
        const heroInfo = root.querySelectorAll<HTMLElement>("[data-hero-info]");
        const heroCtas = root.querySelectorAll<HTMLElement>("[data-hero-cta]");
        const heroPlate = root.querySelector<HTMLElement>("[data-hero-plate]");
        const heroAperture = root.querySelector<HTMLElement>("[data-hero-aperture]");
        const heroSeam = root.querySelector<HTMLElement>("[data-hero-seam]");
        const heroPlateImg = root.querySelector<HTMLElement>("[data-hero-plate-img]");
        const heroTilt = root.querySelector<HTMLElement>("[data-hero-tilt]");
        const heroSheen = root.querySelector<HTMLElement>("[data-hero-sheen]");
        const heroRail = root.querySelectorAll<HTMLElement>("[data-hero-rail]");

        const introTl = gsap.timeline({ defaults: { overwrite: "auto" } });

        // 1. Concrete Monolith emerges slowly from a glowing vertical center titanium light seam (~2.55s luxury tempo)
        if (heroSeam) {
          introTl
            .fromTo(
              heroSeam,
              { scaleY: 0, opacity: 0, transformOrigin: "center center" },
              { scaleY: 1, opacity: 1, duration: 0.56, ease: "power3.out" },
              0.04,
            )
            .to(
              heroSeam,
              { opacity: 0, duration: 0.65, ease: "power2.out" },
              0.68,
            );
        }

        if (heroAperture) {
          introTl.fromTo(
            heroAperture,
            { clipPath: "inset(6% 49.4% 6% 49.4% round 10px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 10px)",
              duration: 1.85,
              ease: "expo.inOut",
              clearProps: "clipPath",
            },
            0.32,
          );
        }

        if (heroPlateImg) {
          introTl.fromTo(
            heroPlateImg,
            { scale: 1.26, filter: "brightness(0.38)" },
            {
              scale: 1.02,
              filter: "brightness(1)",
              duration: 2.35,
              ease: "expo.out",
              clearProps: "filter",
              onComplete: () => {
                if (!desktop) return;
                gsap.to(heroPlateImg, {
                  yPercent: 14,
                  scale: 1.08,
                  ease: "none",
                  scrollTrigger: {
                    trigger: "#top",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.4,
                  },
                });
              },
            },
            0.32,
          );
        }

        // 2. "Curious" & "by" rise leisurely per word out of baseline mask
        if (heroWords.length > 0) {
          introTl.from(
            heroWords,
            {
              yPercent: 118,
              rotation: 1.4,
              opacity: 0,
              duration: 1.35,
              stagger: 0.18,
              ease: "expo.out",
              clearProps: "transform,opacity",
            },
            0.22,
          );
        }

        // 3. Titanium hairline shoots smoothly left -> right
        if (heroRule) {
          introTl.from(
            heroRule,
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.25,
              ease: "power4.out",
              clearProps: "transform",
            },
            0.52,
          );
        }

        // 4. "Nature." unfurls slowly via soft light-blur + tracking condensation + subtle X glide
        if (heroSerif) {
          introTl.fromTo(
            heroSerif,
            {
              opacity: 0,
              x: -22,
              letterSpacing: "0.09em",
              filter: "blur(10px)",
            },
            {
              opacity: 1,
              x: 0,
              letterSpacing: "-0.015em",
              filter: "blur(0px)",
              duration: 1.65,
              ease: "expo.out",
              clearProps: "transform,opacity,letterSpacing,filter",
            },
            0.56,
          );
        }

        if (heroInfo.length > 0) {
          introTl.from(
            heroInfo,
            {
              y: Math.round(22 * distScale),
              opacity: 0,
              duration: 1.12,
              stagger: 0.12,
              ease: "expo.out",
              clearProps: "transform,opacity",
            },
            0.82,
          );
        }

        if (heroCtas.length > 0) {
          introTl.from(
            heroCtas,
            {
              y: Math.round(16 * distScale),
              opacity: 0,
              duration: 0.96,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            1.18,
          );
        }

        if (heroRail.length > 0) {
          introTl.from(
            heroRail,
            {
              y: 12,
              opacity: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            1.38,
          );
        }

        // Hero Counter-Shift Exit: copy rises & fades out while concrete monolith recedes in Z-depth
        if (desktop) {
          const heroExitTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              end: "bottom top",
              scrub: 1.35,
            },
          });

          if (heroCopy) {
            heroExitTl.to(
              heroCopy,
              { y: -42, opacity: 0.14, ease: "power2.inOut" },
              0,
            );
          }

          if (heroTilt) {
            heroExitTl.to(
              heroTilt,
              {
                scale: 0.92,
                yPercent: 10,
                opacity: 0.35,
                transformOrigin: "center top",
                ease: "power2.inOut",
              },
              0,
            );
          }
        }

        // 3D pointer-reactive physical depth & raking sheen on Hero concrete plate
        if (finePointer && heroTilt && heroPlate) {
          const rx = gsap.quickTo(heroPlate, "rotationX", {
            duration: 0.85,
            ease: "power3.out",
          });
          const ry = gsap.quickTo(heroPlate, "rotationY", {
            duration: 0.85,
            ease: "power3.out",
          });
          const tx = gsap.quickTo(heroPlate, "x", {
            duration: 0.85,
            ease: "power3.out",
          });
          const ty = gsap.quickTo(heroPlate, "y", {
            duration: 0.85,
            ease: "power3.out",
          });
          const sx = heroSheen
            ? gsap.quickTo(heroSheen, "xPercent", {
                duration: 0.9,
                ease: "power3.out",
              })
            : null;

          const heroSection = root.querySelector<HTMLElement>("#top");
          const onMove = (e: PointerEvent) => {
            const rect = heroTilt.getBoundingClientRect();
            const nx = Math.max(
              -1,
              Math.min(
                1,
                (e.clientX - (rect.left + rect.width / 2)) /
                  (window.innerWidth * 0.42),
              ),
            );
            const ny = Math.max(
              -1,
              Math.min(
                1,
                (e.clientY - (rect.top + rect.height / 2)) /
                  (window.innerHeight * 0.42),
              ),
            );
            ry(nx * 4.8);
            rx(-ny * 4.0);
            tx(nx * 12);
            ty(ny * 8);
            if (sx) sx(nx * 26);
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

        // Magnetic primary CTA buttons
        if (finePointer) {
          root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
            const mx = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
            const my = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });

            const onMove = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              const dx = e.clientX - (r.left + r.width / 2);
              const dy = e.clientY - (r.top + r.height / 2);
              mx(Math.max(-8, Math.min(8, dx * 0.24)));
              my(Math.max(-6, Math.min(6, dy * 0.24)));
            };
            const onLeave = () => {
              mx(0);
              my(0);
            };
            el.addEventListener("pointermove", onMove, { passive: true });
            el.addEventListener("pointerleave", onLeave, { passive: true });
            cleanups.push(() => {
              el.removeEventListener("pointermove", onMove);
              el.removeEventListener("pointerleave", onLeave);
            });
          });
        }

        // ============================================================
        // LAYER 1B: UNIFIED 3-SEGMENT ENTER -> READING HOLD -> EXIT ENGINE
        // ============================================================
        root.querySelectorAll<HTMLElement>("[data-shift-band]").forEach((band) => {
          const noExit = band.dataset.noExit === "true";
          const shiftLeft = desktop
            ? band.querySelectorAll<HTMLElement>("[data-shift-left]")
            : [];
          const shiftRight = desktop
            ? band.querySelectorAll<HTMLElement>("[data-shift-right]")
            : [];
          const bloomLeft = desktop
            ? band.querySelectorAll<HTMLElement>("[data-bloom-left]")
            : [];
          const bloomRight = desktop
            ? band.querySelectorAll<HTMLElement>("[data-bloom-right]")
            : [];
          const enterY = Math.round(MOTION_DISTANCE.bandEnterY * distScale);
          const exitY = Math.round(MOTION_DISTANCE.bandExitY * distScale);

          if (noExit) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: band,
                start: SHIFT_ZONES.start,
                end: SHIFT_ZONES.noExitEnd,
                scrub: SHIFT_ZONES.scrub,
              },
            });

            tl.fromTo(
              band,
              { opacity: 0, y: enterY, scale: 0.972 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                ease: MOTION_EASE.editorial,
              },
              0,
            );

            if (shiftLeft.length > 0) {
              tl.fromTo(
                shiftLeft,
                { x: -MOTION_DISTANCE.lateralShift },
                { x: 0, duration: 1, ease: MOTION_EASE.editorial },
                0,
              );
            }
            if (shiftRight.length > 0) {
              tl.fromTo(
                shiftRight,
                { x: MOTION_DISTANCE.lateralShift },
                { x: 0, duration: 1, ease: MOTION_EASE.editorial },
                0,
              );
            }
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: band,
              start: SHIFT_ZONES.start,
              end: SHIFT_ZONES.end,
              scrub: SHIFT_ZONES.scrub,
            },
          });

          // Segment 1: Smooth Eased Enter (0.00 -> 0.22)
          tl.fromTo(
            band,
            { opacity: 0, y: enterY, scale: 0.972 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: SHIFT_ZONES.enterDuration,
              ease: MOTION_EASE.editorial,
            },
            0,
          );

          if (shiftLeft.length > 0) {
            tl.fromTo(
              shiftLeft,
              { x: -MOTION_DISTANCE.lateralShift },
              {
                x: 0,
                duration: SHIFT_ZONES.enterDuration,
                ease: MOTION_EASE.editorial,
              },
              0,
            );
          }

          if (shiftRight.length > 0) {
            tl.fromTo(
              shiftRight,
              { x: MOTION_DISTANCE.lateralShift },
              {
                x: 0,
                duration: SHIFT_ZONES.enterDuration,
                ease: MOTION_EASE.editorial,
              },
              0,
            );
          }

          // Experience Bloom-Outward from central spine
          if (bloomLeft.length > 0) {
            tl.fromTo(
              bloomLeft,
              { x: 22 },
              {
                x: 0,
                duration: SHIFT_ZONES.enterDuration,
                ease: MOTION_EASE.editorial,
              },
              0,
            );
          }
          if (bloomRight.length > 0) {
            tl.fromTo(
              bloomRight,
              { x: -24 },
              {
                x: 0,
                duration: SHIFT_ZONES.enterDuration,
                ease: MOTION_EASE.editorial,
              },
              0,
            );
          }

          // Segment 2: Reading Sweet-Spot Hold (0.22 -> 0.86) — 100% locked
          tl.to(band, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: SHIFT_ZONES.holdDuration,
            ease: "none",
          });

          // Segment 3: Smooth Eased Exit at top edge (0.86 -> 1.00)
          tl.to(band, {
            opacity: 0.14,
            y: exitY,
            scale: 0.972,
            duration: SHIFT_ZONES.exitDuration,
            ease: MOTION_EASE.section,
          });
        });

        // ============================================================
        // LAYER 1C: SIGNATURE VARIED PER-SECTION ANIMATIONS
        // ============================================================

        // 1. About Lead Statement — Word-by-Word Scroll Reading Spotlight
        const leadBlock = root.querySelector<HTMLElement>("[data-spotlight-lead]");
        if (leadBlock) {
          const words = leadBlock.querySelectorAll<HTMLElement>("[data-spotlight-word]");
          if (words.length > 0) {
            gsap.fromTo(
              words,
              { opacity: 0.22 },
              {
                opacity: 1,
                stagger: 0.04,
                ease: "none",
                scrollTrigger: {
                  trigger: leadBlock,
                  start: "top 88%",
                  end: "bottom 56%",
                  scrub: 1.25,
                },
              },
            );
          }
        }

        // 2. About Spec Rows — Staggered Wipe from Horizontal Hairlines
        const specRows = root.querySelectorAll<HTMLElement>("[data-spec-row]");
        if (specRows.length > 0) {
          gsap.fromTo(
            specRows,
            { x: -12, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: specRows[0].parentElement,
                start: "top 90%",
                end: "bottom 65%",
                scrub: 1.2,
              },
            },
          );
        }

        // 3. Expertise Drafting-Board Wave — Staggered Skill Slide
        root.querySelectorAll<HTMLElement>("[data-skill-group]").forEach((group) => {
          const waves = group.querySelectorAll<HTMLElement>("[data-skill-wave]");
          if (waves.length === 0) return;
          gsap.fromTo(
            waves,
            { x: desktop ? -16 : -8 },
            {
              x: 0,
              stagger: 0.06,
              ease: "power3.out",
              scrollTrigger: {
                trigger: group,
                start: "top 92%",
                end: "top 58%",
                scrub: 1.2,
              },
            },
          );
        });

        // 4. Beyond Code — Vertical Aperture Clip-Path Unveil + 3-Speed Staggered Z-Parallax
        const apertureCards = root.querySelectorAll<HTMLElement>("[data-aperture-card]");
        if (apertureCards.length > 0) {
          gsap.fromTo(
            apertureCards,
            { clipPath: "inset(16% 0% 0% 0% round 10px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 10px)",
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: apertureCards[0].parentElement,
                start: "top 92%",
                end: "top 54%",
                scrub: 1.3,
              },
            },
          );
        }

        if (desktop) {
          const cols = root.querySelectorAll<HTMLElement>("[data-explore-col]");
          const offsets: Array<[number, number]> = [
            [26, -26],
            [0, 0],
            [-26, 26],
          ];
          cols.forEach((col, i) => {
            const [fromY, toY] = offsets[i] ?? [0, 0];
            if (fromY === 0 && toY === 0) return;
            gsap.fromTo(
              col,
              { y: fromY },
              {
                y: toY,
                ease: "none",
                scrollTrigger: {
                  trigger: col.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.5,
                },
              },
            );
          });
        }

        // 5. Ambient Background Words Parallax
        if (desktop) {
          root
            .querySelectorAll<HTMLElement>("[data-ambient-word]")
            .forEach((word, index) => {
              gsap.fromTo(
                word,
                { xPercent: index % 2 === 0 ? -8 : 8, y: -38 },
                {
                  xPercent: index % 2 === 0 ? 8 : -8,
                  y: 38,
                  ease: "none",
                  scrollTrigger: {
                    trigger: word.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.3,
                  },
                },
              );
            });
        }

        // 7. Kinetic Interlude: opposing velocity-skewed monochrome rails
        const interludeTop = root.querySelector<HTMLElement>("[data-interlude-top]");
        const interludeBottom = root.querySelector<HTMLElement>(
          "[data-interlude-bottom]",
        );
        if (interludeTop) {
          gsap.fromTo(
            interludeTop,
            { xPercent: desktop ? 4 : 2 },
            {
              xPercent: desktop ? -24 : -16,
              ease: "none",
              scrollTrigger: {
                trigger: interludeTop.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.05,
              },
            },
          );
        }
        if (interludeBottom) {
          gsap.fromTo(
            interludeBottom,
            { xPercent: desktop ? -22 : -14 },
            {
              xPercent: desktop ? 5 : 2,
              ease: "none",
              scrollTrigger: {
                trigger: interludeBottom.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.05,
              },
            },
          );
        }

        if (desktop && interludeTop && interludeBottom) {
          const skewTop = gsap.quickTo(interludeTop, "skewX", {
            duration: 0.65,
            ease: "power3.out",
          });
          const skewBottom = gsap.quickTo(interludeBottom, "skewX", {
            duration: 0.65,
            ease: "power3.out",
          });
          let resetTimer = 0;
          ScrollTrigger.create({
            trigger: interludeTop.parentElement,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const v = Math.max(-4.2, Math.min(4.2, self.getVelocity() / 460));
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

        // 8. Animated architectural hairlines
        root
          .querySelectorAll<HTMLElement>("[data-reveal-rule], [data-skill-divider]")
          .forEach((rule) => {
            gsap.fromTo(
              rule,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: rule,
                  start: "top 92%",
                  end: "top 68%",
                  scrub: 0.7,
                },
              },
            );
          });

        // 9. Progressive Experience vertical titanium spine + active milestone dots
        root
          .querySelectorAll<HTMLElement>("[data-experience-spine]")
          .forEach((spine) => {
            gsap.fromTo(
              spine,
              { scaleY: 0, transformOrigin: "top center" },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: spine.parentElement,
                  start: "top 76%",
                  end: "bottom 52%",
                  scrub: 1.35,
                },
              },
            );
          });

        root
          .querySelectorAll<HTMLElement>("[data-timeline-entry]")
          .forEach((entry) => {
            const dot = entry.querySelector<HTMLElement>("[data-timeline-dot]");
            if (!dot) return;
            ScrollTrigger.create({
              trigger: entry,
              start: SCROLL_START.timeline,
              onEnter: () => dot.setAttribute("data-active", "true"),
              onLeaveBack: () => dot.setAttribute("data-active", "false"),
            });
          });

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

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const heroLines = root.querySelectorAll<HTMLElement>("[data-hero-line]");
      const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");

      const tl = gsap.timeline();
      if (heroLines.length > 0) {
        tl.from(
          heroLines,
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            clearProps: "transform,opacity",
          },
          0.05,
        );
      }
      if (heroItems.length > 0) {
        tl.from(
          heroItems,
          {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.16,
        );
      }

      root.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 68%",
              scrub: 0.65,
            },
          },
        );
      });

      root.querySelectorAll<HTMLElement>("[data-shutter-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 66%",
              scrub: 0.7,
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
