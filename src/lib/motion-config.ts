/**
 * Timing, easing, stagger, and state tokens aligned with PRD Section 10.
 */

export const DURATION = {
  micro: 0.18, // 120 to 220ms
  button: 0.22, // 150 to 250ms
  textReveal: 0.5, // 350 to 550ms
  support: 0.65, // 450 to 750ms
  assembly: 0.98, // 700 to 1200ms
  transition: 1.2, // 800 to 1500ms
  choreography: 1.65, // 1200 to 2200ms
} as const;

export const EASE = {
  cssDecel: "cubic-bezier(0.22, 1, 0.36, 1)",
  cssReveal: "cubic-bezier(0.16, 1, 0.3, 1)",
  cssControl: "cubic-bezier(0.76, 0, 0.24, 1)",
  decel: "power3.out",
  reveal: "expo.out",
  control: "power4.inOut",
  scrub: "none",
} as const;

export const STAGGER = {
  small: 0.065, // 50 to 100ms
  major: 0.115, // 80 to 150ms
} as const;

export const SCROLL = {
  enter: "top 84%",
  enterEarly: "top 92%",
  scrubStart: "top bottom",
  scrubEnd: "bottom top",
} as const;

export type MotionState =
  | "initial"
  | "entering"
  | "active"
  | "transforming"
  | "settling"
  | "resting";

export function setMotionState(el: Element | null | undefined, state: MotionState) {
  if (!el) return;
  el.setAttribute("data-motion-state", state);
}
