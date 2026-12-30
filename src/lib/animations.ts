import gsap from "gsap";
import { DURATION, EASE, SCROLL, STAGGER, setMotionState } from "./motion-config";

export type Direction = "left" | "right" | "up" | "down";

function directionOffset(direction: Direction, distance: number) {
  switch (direction) {
    case "left":
      return { x: -distance, y: 0 };
    case "right":
      return { x: distance, y: 0 };
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
  }
}

/**
 * Grammar 1: Assembly Reveal
 * Multiple elements converge from distinct starting vectors and settle into resting state.
 */
export function assemblyReveal(
  container: Element,
  items: { target: gsap.TweenTarget; from: gsap.TweenVars; at?: gsap.Position }[],
  options?: { trigger?: Element; scroll?: boolean; duration?: number }
) {
  const scroll = options?.scroll ?? false;
  const tl = gsap.timeline({
    onStart: () => setMotionState(container, "entering"),
    onComplete: () => setMotionState(container, "resting"),
    ...(scroll
      ? {
          scrollTrigger: {
            trigger: options?.trigger ?? container,
            start: SCROLL.enter,
            once: true,
          },
        }
      : {}),
  });

  items.forEach(({ target, from, at }, index) => {
    tl.from(
      target,
      {
        ...from,
        duration: from.duration ?? options?.duration ?? DURATION.assembly,
        ease: from.ease ?? EASE.reveal,
        clearProps: "transform,opacity,clipPath",
      },
      at ?? index * STAGGER.major
    );
  });

  return tl;
}

/**
 * Grammar 2: Directional Reveal
 * Enters cleanly along a specified axis with intentional deceleration.
 */
export function directionalReveal(
  target: gsap.TweenTarget,
  options: {
    direction: Direction;
    distance?: number;
    duration?: number;
    stagger?: number;
    trigger?: Element;
    start?: string;
    delay?: number;
  }
) {
  const { x, y } = directionOffset(options.direction, options.distance ?? 36);
  return gsap.from(target, {
    x,
    y,
    opacity: 0,
    duration: options.duration ?? DURATION.support,
    delay: options.delay ?? 0,
    stagger: options.stagger ?? STAGGER.small,
    ease: EASE.decel,
    clearProps: "transform,opacity",
    ...(options.trigger
      ? {
          scrollTrigger: {
            trigger: options.trigger,
            start: options.start ?? SCROLL.enter,
            once: true,
          },
        }
      : {}),
  });
}

/**
 * Grammar 3: Mask Reveal
 * Reveals headlines, media frames, and editorial statements via clip-path.
 */
export function maskReveal(
  target: gsap.TweenTarget,
  options?: {
    from?: "bottom" | "left" | "right" | "top";
    duration?: number;
    stagger?: number;
    trigger?: Element;
    start?: string;
    withShift?: number;
  }
) {
  const edge = options?.from ?? "bottom";
  const clipFrom =
    edge === "bottom"
      ? "inset(0% 0% 100% 0%)"
      : edge === "top"
        ? "inset(100% 0% 0% 0%)"
        : edge === "left"
          ? "inset(0% 100% 0% 0%)"
          : "inset(0% 0% 0% 100%)";

  const shift = options?.withShift ?? (edge === "bottom" ? 26 : edge === "top" ? -26 : 0);

  return gsap.fromTo(
    target,
    { clipPath: clipFrom, y: shift, opacity: 0.99 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      y: 0,
      opacity: 1,
      duration: options?.duration ?? DURATION.transition,
      stagger: options?.stagger ?? STAGGER.major,
      ease: EASE.reveal,
      clearProps: "clipPath,transform,opacity",
      ...(options?.trigger
        ? {
            scrollTrigger: {
              trigger: options.trigger,
              start: options.start ?? SCROLL.enter,
              once: true,
            },
          }
        : {}),
    }
  );
}

/**
 * Grammar 4: Organic Morph
 * Transforms clip-path, border-radius, or scale/aspect proportions with scroll or trigger.
 */
export function organicMorph(
  target: gsap.TweenTarget,
  fromVars: gsap.TweenVars,
  toVars: gsap.TweenVars,
  trigger: Element,
  options?: { start?: string; end?: string; scrub?: number | boolean }
) {
  return gsap.fromTo(target, fromVars, {
    ...toVars,
    ease: toVars.ease ?? EASE.scrub,
    scrollTrigger: {
      trigger,
      start: options?.start ?? SCROLL.scrubStart,
      end: options?.end ?? "center center",
      scrub: options?.scrub ?? 0.9,
      onEnter: () => setMotionState(trigger, "transforming"),
      onLeave: () => setMotionState(trigger, "resting"),
      onEnterBack: () => setMotionState(trigger, "transforming"),
    },
  });
}

/**
 * Grammar 5: Spatial Shift
 * Scroll-linked horizontal or vertical translation across a composition.
 */
export function spatialShift(
  target: gsap.TweenTarget,
  options: {
    trigger: Element;
    xFrom?: number;
    xTo?: number;
    yFrom?: number;
    yTo?: number;
    start?: string;
    end?: string;
    scrub?: number | boolean;
  }
) {
  return gsap.fromTo(
    target,
    { x: options.xFrom ?? 0, y: options.yFrom ?? 0 },
    {
      x: options.xTo ?? 0,
      y: options.yTo ?? 0,
      ease: EASE.scrub,
      scrollTrigger: {
        trigger: options.trigger,
        start: options.start ?? SCROLL.scrubStart,
        end: options.end ?? SCROLL.scrubEnd,
        scrub: options.scrub ?? 0.85,
      },
    }
  );
}

/**
 * Grammar 6: Layered Overlap
 * Restrained foreground/background depth shift creating visual hierarchy.
 */
export function layeredOverlap(
  target: gsap.TweenTarget,
  trigger: Element,
  yPercentDelta: number,
  options?: { scrub?: number; start?: string; end?: string }
) {
  return gsap.fromTo(
    target,
    { yPercent: -yPercentDelta * 0.5 },
    {
      yPercent: yPercentDelta * 0.5,
      ease: EASE.scrub,
      scrollTrigger: {
        trigger,
        start: options?.start ?? SCROLL.scrubStart,
        end: options?.end ?? SCROLL.scrubEnd,
        scrub: options?.scrub ?? 0.9,
      },
    }
  );
}

/**
 * Grammar 7: Progressive Line Growth
 * Grows structural hairlines, timelines, and connectors via scaleX, scaleY, or SVG stroke.
 */
export function progressiveLineGrow(
  target: gsap.TweenTarget,
  options: {
    axis?: "x" | "y";
    trigger: Element;
    start?: string;
    end?: string;
    scrub?: number | boolean;
    duration?: number;
  }
) {
  const axis = options.axis ?? "y";
  const fromScale = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
  const toScale = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };
  const origin = axis === "x" ? "left center" : "top center";

  if (options.scrub !== undefined && options.scrub !== false) {
    return gsap.fromTo(
      target,
      { ...fromScale, transformOrigin: origin },
      {
        ...toScale,
        ease: EASE.scrub,
        scrollTrigger: {
          trigger: options.trigger,
          start: options.start ?? "top 80%",
          end: options.end ?? "bottom 60%",
          scrub: options.scrub === true ? 0.6 : options.scrub,
        },
      }
    );
  }

  return gsap.fromTo(
    target,
    { ...fromScale, transformOrigin: origin },
    {
      ...toScale,
      duration: options.duration ?? DURATION.transition,
      ease: EASE.reveal,
      scrollTrigger: {
        trigger: options.trigger,
        start: options.start ?? SCROLL.enter,
        once: true,
      },
    }
  );
}
