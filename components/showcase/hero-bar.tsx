"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon, CopyIcon, LayersIcon } from "lucide-react"
import { toast } from "sonner"

import { SeedColorPicker } from "@/components/theme/seed-color-picker"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const INSTALL_CMD = "npx shadcn@latest add @slzx1/theme @slzx1/button @slzx1/motion"

const EXPRESSION_LOOP = [
  { step: "01", label: "视觉理解", detail: "纵深与对比" },
  { step: "02", label: "直接操作", detail: "物理反馈" },
  { step: "03", label: "过渡变化", detail: "弹簧因果" },
  { step: "04", label: "结果呈现", detail: "清晰回执" },
] as const

export function ShowcaseHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-card border border-primary-bottom/70 bg-tactile-primary text-primary-foreground shadow-primary">
            <LayersIcon className="size-4" />
          </div>
          <span className="font-heading text-sm font-semibold tracking-tight">
            slzx1-ui
          </span>
          <Badge variant="outline" className="font-mono">
            @slzx1
          </Badge>
        </div>

        <nav
          aria-label="页面导航"
          className="hidden items-center gap-1 text-sm text-muted-foreground sm:flex"
        >
          {[
            { href: "#foundations", label: "Depth & Color" },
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
          <Link
            href="/demo"
            className="rounded-control px-2.5 py-1.5 font-medium text-primary transition-colors duration-fast hover:bg-primary-container"
          >
            Demo 工作台
          </Link>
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
  const [copied, setCopied] = React.useState(false)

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
    <section className="space-y-6 rounded-overlay border border-border/90 bg-card p-6 shadow-card sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="outline">Tactile 2.5D</Badge>
            <Badge variant="secondary">HCT Dynamic Color</Badge>
            <Badge variant="secondary">Radix + Motion</Badge>
          </div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            用视觉纵深与动效表达信息
          </h1>
        </div>

        <div className="flex w-fit max-w-full items-center gap-2 rounded-control border border-input bg-surface-container-low py-1 pr-1.5 pl-3 shadow-well">
          <code className="truncate font-mono text-xs text-foreground">
            {INSTALL_CMD}
          </code>
          <Button
            variant="outline"
            size="icon-xs"
            onClick={copyInstall}
            aria-label="复制安装命令"
          >
            {copied ? <CheckIcon className="text-success" /> : <CopyIcon />}
          </Button>
        </div>
      </div>

      {/* 4-step visual expression model */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {EXPRESSION_LOOP.map((item, idx) => (
          <div
            key={item.step}
            className="relative flex items-center justify-between rounded-card border border-border/80 bg-surface-container-low px-3.5 py-3 shadow-well"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs font-medium text-primary">
                  {item.step}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">{item.detail}</div>
            </div>
            {idx < EXPRESSION_LOOP.length - 1 && (
              <ArrowRightIcon
                className="hidden size-3.5 shrink-0 text-muted-foreground/60 sm:block"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
