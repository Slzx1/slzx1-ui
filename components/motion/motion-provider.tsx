"use client"

import { MotionConfig } from "motion/react"
import * as React from "react"

import { springs } from "@/lib/motion"

/**
 * App-wide motion defaults.
 * - reducedMotion="user": honours the OS setting — transforms/layout animations
 *   are skipped, opacity fades are kept.
 * - default transition = springs.base, so a bare `animate={{ x: 10 }}` is on-system.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={springs.base}>
      {children}
    </MotionConfig>
  )
}
