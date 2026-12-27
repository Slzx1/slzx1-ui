"use client"

import * as React from "react"
import { CheckIcon, CopyIcon, LayersIcon } from "lucide-react"
import { toast } from "sonner"

import { SeedColorPicker } from "@/components/theme/seed-color-picker"
import { useSeedTheme } from "@/components/theme/seed-theme-provider"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DEFAULT_SEED } from "@/lib/m3-theme"
import { cn } from "@/lib/utils"

const QUICK_SEEDS = [
  { name: "靛蓝", hex: "#4F6BED" },
  { name: "青瓷", hex: "#0F766E" },
  { name: "苔绿", hex: "#3F7D45" },
  { name: "琥珀", hex: "#D97706" },
  { name: "玫瑰", hex: "#C24B8A" },
  { name: "紫藤", hex: "#7C5CE6" },
] as const

const INSTALL_CMD = "npx shadcn@latest add @slzx1/theme @slzx1/button @slzx1/motion"

export function ShowcaseHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-card bg-primary text-primary-foreground">
            <LayersIcon className="size-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-sm font-semibold tracking-tight">
              slzx1-ui
            </span>
            <Badge variant="tonal" className="font-mono">
              @slzx1
            </Badge>
          </div>
        </div>

        <nav
          aria-label="页面导航"
          className="hidden items-center gap-1 text-sm text-muted-foreground sm:flex"
        >
          {[
            { href: "#foundations", label: "Foundations" },
            { href: "#components", label: "Components" },
            { href: "#motion", label: "Motion" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-control px-2.5 py-1.5 transition-colors duration-fast hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SeedColorPicker />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export function ShowcaseHero() {
  const { seed, setSeed } = useSeedTheme()
  const [copied, setCopied] = React.useState(false)
  const activeSeed = (seed ?? DEFAULT_SEED).toUpperCase()

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD)
      setCopied(true)
      toast.success("已复制安装命令")
      setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.info(INSTALL_CMD)
    }
  }

  return (
    <section className="space-y-6 rounded-overlay border border-border bg-card p-6 sm:p-8">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="tonal">Next.js · Tailwind v4</Badge>
          <Badge variant="secondary">Radix + shadcn Registry</Badge>
          <Badge variant="secondary">M3 Dynamic Color</Badge>
          <Badge variant="secondary">Motion</Badge>
        </div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          柔和、可定制、面向 AI 的 React 设计系统
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          一份种子色驱动亮/暗语义色板，所有组件源码归你掌控；搭配 M3 动效分类与 AI Agent 规范，既可直接安装使用，也可按需微调。
        </p>
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            一键试色：
          </span>
          {QUICK_SEEDS.map((item) => {
            const active = activeSeed === item.hex
            return (
              <button
                key={item.hex}
                type="button"
                onClick={() => setSeed(item.hex)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-fast focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none",
                  active
                    ? "border-primary bg-primary-container text-primary-container-foreground"
                    : "border-border bg-surface-container-low text-foreground hover:bg-accent"
                )}
              >
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: item.hex }}
                  aria-hidden="true"
                />
                {item.name}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2 rounded-control border border-border bg-surface-container-low px-3 py-1.5">
          <code className="truncate font-mono text-xs text-foreground">
            {INSTALL_CMD}
          </code>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={copyInstall}
            aria-label="复制安装命令"
          >
            {copied ? <CheckIcon className="text-success" /> : <CopyIcon />}
          </Button>
        </div>
      </div>
    </section>
  )
}
