"use client"

import * as React from "react"
import { useReducedMotion, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

export interface NumberTickerProps {
  value: number
  /** Number of decimal places. Defaults to 0. */
  decimals?: number
  prefix?: string
  suffix?: string
  locale?: string
  className?: string
}

/**
 * Spring-animated numeric counter with tabular numerals (`tabular-nums`).
 * Jumps directly to the target value when `prefers-reduced-motion` is enabled.
 */
export function NumberTicker({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "en-US",
  className,
}: NumberTickerProps) {
  const reduced = useReducedMotion()
  const spring = useSpring(value, { stiffness: 180, damping: 26, mass: 0.8 })
  const [animated, setAnimated] = React.useState(value)

  React.useEffect(() => {
    if (reduced) {
      spring.jump(value)
      return
    }
    spring.set(value)
  }, [value, reduced, spring])

  React.useEffect(() => {
    return spring.on("change", (latest) => {
      setAnimated(latest)
    })
  }, [spring])

  const shown = reduced ? value : animated

  const formatted = React.useMemo(() => {
    const rounded = Number(shown.toFixed(decimals))
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(Object.is(rounded, -0) ? 0 : rounded)
  }, [shown, decimals, locale])

  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
