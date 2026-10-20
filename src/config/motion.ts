/**
 * Motion settings. The CSS tokens live in src/styles/motion.css; these are the same values for
 * the few places that need them in JavaScript (the `motion` library, media queries, limits).
 * Keep the two files in step.
 */
export const easing = {
  /** --ease-out */
  out: [0.22, 1, 0.36, 1],
  /** --ease-in-out */
  inOut: [0.65, 0, 0.35, 1],
} as const;

/** Seconds, the unit the `motion` library expects. Mirrors --dur-fast, --dur-base, --dur-slow, --dur-hero. */
export const duration = {
  fast: 0.15,
  base: 0.3,
  slow: 0.6,
  hero: 0.9,
} as const;

export const motionLimits = {
  /** --stagger, in milliseconds */
  staggerMs: 70,
  /** --reveal-distance, in pixels */
  revealDistancePx: 24,
  /** Parallax never moves a layer further than this */
  parallaxMaxPx: 40,
  /** Tilt never rotates a card further than this */
  tiltMaxDeg: 6,
  /** FloatLoop bobs between these distances (px) and runs for this long (s) */
  floatDistancePx: { min: 6, max: 10 },
  floatDurationS: { min: 6, max: 9 },
  /** SplitHeading falls back to a plain fade above this many words */
  splitHeadingMaxWords: 12,
  /** Looping animations visible at the same time on a page */
  maxSimultaneousLoops: 3,
} as const;

/** Media queries that decide whether an effect runs. */
export const motionQueries = {
  reducedMotion: "(prefers-reduced-motion: reduce)",
  /** A mouse or trackpad: hover and fine pointer. Touch screens do not match. */
  finePointer: "(hover: hover) and (pointer: fine)",
  /** Wide enough for parallax */
  desktop: "(min-width: 64rem)",
} as const;
