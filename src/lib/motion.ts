/**
 * Global Motion Tokens — Cool Titanium Architectural Monochrome
 */

export const MOTION_DURATION = {
  instant: 0.14,
  fast: 0.22,
  standard: 0.38,
  expressive: 0.62,
  cinematic: 0.85,
  extended: 1.05,
} as const;

export const MOTION_EASE = {
  standard: "power2.out",
  editorial: "power3.out",
  hero: "power4.out",
  section: "power2.inOut",
  ambient: "sine.inOut",
  dramatic: "expo.out",
} as const;

export const MOTION_DISTANCE = {
  small: 10,
  text: 18,
  visual: 28,
  bandEnterY: 40,
  bandExitY: -26,
  lateralShift: 24,
  mobileScale: 0.55,
} as const;

export const MOTION_STAGGER = {
  small: 0.055,
  line: 0.09,
  block: 0.13,
} as const;

export const SCROLL_START = {
  default: "top 86%",
  early: "top 90%",
  timeline: "top 82%",
} as const;

/**
 * Unified 3-segment Enter -> Reading Hold -> Exit scroll windows.
 * Keeps anchor targets at 100% opacity while giving smooth eased enter & exit at viewport edges.
 */
export const SHIFT_ZONES = {
  start: "top 96%",
  end: "bottom -6%",
  noExitEnd: "top 58%",
  enterDuration: 0.22,
  holdDuration: 0.64,
  exitDuration: 0.14,
  scrub: 1.35,
} as const;
