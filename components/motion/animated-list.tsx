"use client"

import * as React from "react"
import { AnimatePresence, LayoutGroup, motion, type HTMLMotionProps } from "motion/react"

import { fades, springs } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function AnimatedList({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <LayoutGroup>
      <div className={cn("relative flex flex-col gap-2", className)}>
        <AnimatePresence initial={false} mode="popLayout">
          {children}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  )
}

export function AnimatedListItem({
  children,
  className,
  ...props
}: HTMLMotionProps<"div">) {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, scale: 0.96, y: -4 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { ...springs.base, opacity: fades.in },
      }}
      exit={{
        opacity: 0,
        scale: 0.96,
        transition: { ...springs.fastFlat, opacity: fades.fastOut },
      }}
      transition={{ layout: springs.baseFlat }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
