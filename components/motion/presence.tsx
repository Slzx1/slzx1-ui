"use client"

import * as React from "react"
import { AnimatePresence, motion, type HTMLMotionProps } from "motion/react"

import { presence, type PresencePreset } from "@/lib/motion"

export interface PresenceProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  /** Whether the child is mounted. */
  show: boolean
  /** Motion preset from lib/motion.ts. Defaults to "scale". */
  preset?: PresencePreset
  /** Wait for exit before enter when swapping keyed children. */
  mode?: "sync" | "wait" | "popLayout"
}

/**
 * Conditional enter/exit wrapper using system motion presets.
 * Respects <MotionProvider reducedMotion="user"> automatically.
 */
export function Presence({
  show,
  preset = "scale",
  mode = "sync",
  children,
  ...props
}: PresenceProps) {
  return (
    <AnimatePresence initial={false} mode={mode}>
      {show && (
        <motion.div
          key="presence"
          variants={presence[preset]}
          initial="initial"
          animate="animate"
          exit="exit"
          {...props}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
