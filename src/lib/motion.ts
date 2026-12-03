/**
 * Motion tokens - the single source of truth for timing, easing,
 * media queries and ScrollTrigger defaults. Mirrors the CSS custom
 * properties in globals.css. Never hard-code a duration or ease in a
 * component; import from here.
 */

/** Seconds (GSAP). Ranges follow the brief §5.3. */
export const duration = {
  hover: 0.24, // 180-300ms
  button: 0.32, // 200-350ms
  textReveal: 0.8, // 500-900ms
  imageReveal: 1.1, // 800-1200ms
  section: 1.1, // 700-1400ms
  menu: 0.9,
  pageCover: 0.7,
  pageReveal: 0.8,
} as const;

/** No bounce anywhere. `expo` family for cinematic movement. */
export const ease = {
  out: "expo.out",
  inOut: "expo.inOut",
  soft: "power3.out",
  softInOut: "power3.inOut",
  linear: "none",
} as const;

export const stagger = {
  chars: 0.018,
  words: 0.05,
  lines: 0.09,
  items: 0.08,
  strips: 0.05,
} as const;

/**
 * Motion tiers → media queries.
 * Keep in sync with the inline script in app/layout.tsx.
 */
export const mq = {
  /** Device capable of the full cinematic experience (pins, Lenis, cursor). */
  fullDevice: "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
  full: "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  /** Tablet and up: parallax, sticky stacks. */
  lite: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  /** Any viewport that allows motion at all: text/image reveals. */
  motionOK: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  /** Touch / no-hover devices. */
  touch: "(hover: none), (pointer: coarse)",
} as const;

export const breakpoints = { md: 768, lg: 1024, xl: 1280, "2xl": 1536 } as const;

/** ScrollTrigger defaults shared by animation primitives. */
export const trigger = {
  reveal: { start: "top 86%" },
  revealLate: { start: "top 94%" },
  parallax: { start: "top bottom", end: "bottom top" },
} as const;

/** Parallax amplitude (% of element height) per depth layer. */
export const parallax = {
  background: 8,
  midground: 4,
  foreground: -4,
  decoration: -14,
} as const;
