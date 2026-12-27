"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { fades, springs } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface CollapseProps {
  open: boolean
  children: React.ReactNode
  className?: string
}

/**
 * Smooth height + opacity disclosure without overshoot (`springs.baseFlat`).
 * Interruptible mid-flight if toggled rapidly.
 */
export function Collapse({ open, children, className }: CollapseProps) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="collapse"
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: "auto",
            opacity: 1,
            transition: {
              height: springs.baseFlat,
              opacity: fades.in,
            },
          }}
          exit={{
            height: 0,
            opacity: 0,
            transition: {
              height: springs.fastFlat,
              opacity: fades.fastOut,
            },
          }}
          className={cn("overflow-hidden", className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
