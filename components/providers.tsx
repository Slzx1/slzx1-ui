"use client"

import * as React from "react"

import { MotionProvider } from "@/components/motion/motion-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { SeedThemeProvider } from "@/components/theme/seed-theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

/** Everything an app needs at the root. Mount once in app/layout.tsx. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SeedThemeProvider>
        <MotionProvider>
          <TooltipProvider delayDuration={300}>
            {children}
            <Toaster />
          </TooltipProvider>
        </MotionProvider>
      </SeedThemeProvider>
    </ThemeProvider>
  )
}
