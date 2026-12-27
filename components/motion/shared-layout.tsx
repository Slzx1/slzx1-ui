"use client"

import * as React from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"

import { fadeThrough, sharedAxis, springs } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface SegmentedOption<T extends string> {
  value: T
  label: React.ReactNode
}

/**
 * M3 Container Transform (micro): segmented pill control where the active
 * indicator glides between options via `layoutId` spring physics.
 */
export function SharedPillGroup<T extends string>({
  options,
  value,
  onValueChange,
  layoutId,
  className,
}: {
  options: readonly SegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  layoutId?: string
  className?: string
}) {
  const autoId = React.useId()
  const pillId = layoutId ?? `shared-pill-${autoId}`

  return (
    <LayoutGroup id={pillId}>
      <div
        role="tablist"
        className={cn(
          "inline-flex items-center gap-0.5 rounded-card border border-border/70 bg-surface-container p-1 shadow-well",
          className
        )}
      >
        {options.map((opt) => {
          const active = opt.value === value
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onValueChange(opt.value)}
              className={cn(
                "relative inline-flex h-8 items-center justify-center rounded-control px-3 text-sm font-medium transition-colors duration-fast focus-visible:ring-3 focus-visible:ring-ring/35 focus-visible:outline-none",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId={pillId}
                  transition={springs.baseFlat}
                  className="absolute inset-0 rounded-control border border-border/70 bg-tactile-surface shadow-raised"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {opt.label}
              </span>
            </button>
          )
        })}
      </div>
    </LayoutGroup>
  )
}

/**
 * M3 Shared Axis transition: directional slide between sibling views (steps,
 * date ranges, wizard pages). Pass `direction={1}` for forward, `-1` for back.
 */
export function SharedAxisSwitch({
  activeKey,
  direction = 1,
  axis = "x",
  children,
  className,
}: {
  activeKey: string | number
  direction?: 1 | -1
  axis?: "x" | "y"
  children: React.ReactNode
  className?: string
}) {
  const variants = React.useMemo(() => sharedAxis(axis), [axis])

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <AnimatePresence initial={false} mode="wait" custom={direction}>
        <motion.div
          key={activeKey}
          custom={direction}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/**
 * M3 Fade Through transition: swaps unrelated content inside the same slot.
 */
export function FadeThroughSwitch({
  activeKey,
  children,
  className,
}: {
  activeKey: string | number
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={activeKey}
          variants={fadeThrough}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
