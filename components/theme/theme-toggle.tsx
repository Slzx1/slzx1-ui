"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { fades, springs } from "@/lib/motion"
import { transitionTheme } from "@/lib/theme-transition"

const emptySubscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const isDark = mounted && resolvedTheme === "dark"

  function handleToggle(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const origin =
      e.clientX === 0 && e.clientY === 0
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : { x: e.clientX, y: e.clientY }

    transitionTheme(isDark ? "light" : "dark", setTheme, origin)
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={handleToggle}
          aria-label={isDark ? "切换为亮色模式" : "切换为暗色模式"}
          className="relative overflow-hidden"
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={isDark ? "sun" : "moon"}
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{
                opacity: 1,
                rotate: 0,
                scale: 1,
                transition: { ...springs.fast, opacity: fades.fastIn },
              }}
              exit={{
                opacity: 0,
                rotate: 45,
                scale: 0.7,
                transition: { ...springs.fastFlat, opacity: fades.fastOut },
              }}
              className="inline-flex items-center justify-center"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </motion.span>
          </AnimatePresence>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <span>切换亮/暗色</span>
        <Kbd>D</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}
