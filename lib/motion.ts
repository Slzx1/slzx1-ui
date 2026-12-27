/**
 * Motion foundations — the ONLY place durations, easings and springs are defined
 * for JS animations. Mirrors the CSS tokens in app/globals.css.
 *
 * Decision rule (M3-derived):
 *   • position / size / layout  → spring  (interruptible, reverses naturally)
 *   • opacity / color            → tween   (duration + easing; springs add nothing)
 *   • hover / press / focus      → plain CSS transition (`transition-colors duration-fast`)
 *   • exits are faster than enters (× EXIT_FACTOR)
 */
import type { Transition, Variants } from "motion/react"

/** Seconds. Keep in sync with --duration-* in globals.css. */
export const duration = {
  fast: 0.15,
  base: 0.25,
  slow: 0.4,
} as const

export const EXIT_FACTOR = 0.7

/** Cubic-bezier easings (M3). */
type Bezier = [number, number, number, number]

export const ease: Record<"standard" | "decelerate" | "accelerate", Bezier> = {
  standard: [0.2, 0, 0, 1],
  decelerate: [0.05, 0.7, 0.1, 1], // entering
  accelerate: [0.3, 0, 0.8, 0.15], // leaving
}

/** `{ x: v }` or `{ y: v }` — keeps variant objects strictly typed. */
const along = (axis: "x" | "y", v: number) => (axis === "x" ? { x: v } : { y: v })

/**
 * Springs expressed with `visualDuration`, so they line up with the duration
 * ladder. A tiny bounce gives the "soft & friendly" feel; use `springs.*Flat`
 * where overshoot would look wrong (e.g. height collapses, progress bars).
 */
export const springs = {
  fast: { type: "spring", visualDuration: duration.fast, bounce: 0.1 },
  base: { type: "spring", visualDuration: duration.base, bounce: 0.12 },
  slow: { type: "spring", visualDuration: duration.slow, bounce: 0.12 },
  fastFlat: { type: "spring", visualDuration: duration.fast, bounce: 0 },
  baseFlat: { type: "spring", visualDuration: duration.base, bounce: 0 },
  slowFlat: { type: "spring", visualDuration: duration.slow, bounce: 0 },
} as const satisfies Record<string, Transition>

/** Opacity / color tweens. */
export const fades = {
  in: { duration: duration.base, ease: ease.decelerate },
  out: { duration: duration.base * EXIT_FACTOR, ease: ease.accelerate },
  fastIn: { duration: duration.fast, ease: ease.standard },
  fastOut: { duration: duration.fast * EXIT_FACTOR, ease: ease.standard },
} as const satisfies Record<string, Transition>

/* ── Presence presets (enter / exit) ───────────────────────────────── */

export type PresencePreset = "fade" | "scale" | "slide-up" | "slide-down" | "slide-left" | "slide-right"

const OFFSET = 8 // px — small offsets read as "appearing", large ones as "travelling"

function slide(axis: "x" | "y", from: number): Variants {
  return {
    initial: { opacity: 0, ...along(axis, from) },
    animate: { opacity: 1, ...along(axis, 0), transition: { ...springs.base, opacity: fades.in } },
    exit: {
      opacity: 0,
      ...along(axis, from / 2),
      transition: { ...springs.fastFlat, opacity: fades.out },
    },
  }
}

export const presence: Record<PresencePreset, Variants> = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: fades.in },
    exit: { opacity: 0, transition: fades.out },
  },
  scale: {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1, transition: { ...springs.base, opacity: fades.in } },
    exit: { opacity: 0, scale: 0.98, transition: { ...springs.fastFlat, opacity: fades.out } },
  },
  "slide-up": slide("y", OFFSET),
  "slide-down": slide("y", -OFFSET),
  "slide-left": slide("x", OFFSET),
  "slide-right": slide("x", -OFFSET),
}

/* ── M3 transition patterns ────────────────────────────────────────── */

/** Shared axis: for navigating between siblings (steps, tabs, pages). `custom` = direction (1 | -1). */
export function sharedAxis(axis: "x" | "y" = "x", distance = 24): Variants {
  return {
    initial: (dir: number = 1) => ({ opacity: 0, ...along(axis, distance * dir) }),
    animate: { opacity: 1, ...along(axis, 0), transition: { ...springs.slowFlat, opacity: fades.in } },
    exit: (dir: number = 1) => ({
      opacity: 0,
      ...along(axis, -distance * dir),
      transition: { ...springs.baseFlat, opacity: fades.out },
    }),
  }
}

/** Fade through: for swapping unrelated content in the same container. */
export const fadeThrough: Variants = {
  initial: { opacity: 0, scale: 0.98 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { delay: duration.fast * EXIT_FACTOR, ...fades.in, scale: springs.base },
  },
  exit: { opacity: 0, transition: fades.fastOut },
}

/** Stagger for lists: keep total under `duration.slow`. */
export function stagger(count: number, max = duration.slow): Transition {
  return { staggerChildren: Math.min(0.04, max / Math.max(count, 1)) }
}
