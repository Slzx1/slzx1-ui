"use client"

import * as React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const DEPTH_PLANES = [
  {
    z: "Z -1",
    name: "Recessed Well",
    role: "输入框 · 轨道",
    cls: "border border-input bg-surface-container-low shadow-well",
  },
  {
    z: "Z 0",
    name: "Canvas",
    role: "页面画布",
    cls: "border border-dashed border-border bg-background",
  },
  {
    z: "Z +1",
    name: "Raised Card",
    role: "内容分组",
    cls: "border border-border/90 bg-card shadow-card",
  },
  {
    z: "Z +2",
    name: "Tactile Cap",
    role: "可点击控件",
    cls: "border border-primary-bottom/80 bg-tactile-primary text-primary-foreground shadow-primary",
  },
  {
    z: "Z +3",
    name: "Overlay",
    role: "菜单 · 弹窗",
    cls: "rounded-overlay border border-border bg-popover shadow-overlay",
  },
] as const

const COLOR_ROLES = [
  { name: "Primary", cls: "border border-primary-bottom/70 bg-tactile-primary text-primary-foreground shadow-primary" },
  { name: "Primary Soft", cls: "border border-primary/20 bg-primary-container text-primary-container-foreground" },
  { name: "Secondary", cls: "border border-border bg-secondary text-secondary-foreground" },
  { name: "Inverse", cls: "border border-transparent bg-inverse-surface text-inverse-foreground" },
  { name: "Success", cls: "border border-success/25 bg-success-container text-success-container-foreground" },
  { name: "Warning", cls: "border border-warning/25 bg-warning-container text-warning-container-foreground" },
  { name: "Info", cls: "border border-info/25 bg-info-container text-info-container-foreground" },
  { name: "Destructive", cls: "border border-destructive/25 bg-destructive-container text-destructive-container-foreground" },
] as const

const SHAPE_TOKENS = [
  { name: "rounded-control", px: "6px", cls: "rounded-control" },
  { name: "rounded-card", px: "8px", cls: "rounded-card" },
  { name: "rounded-overlay", px: "12px", cls: "rounded-overlay" },
  { name: "rounded-full", px: "full", cls: "rounded-full" },
] as const

export function FoundationsSection() {
  return (
    <section id="foundations" className="scroll-mt-20 space-y-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-heading text-xl font-semibold tracking-tight">
          01 · Depth &amp; Color
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          Top-down light · HCT seed math
        </span>
      </div>

      {/* 5 Z-planes specimen */}
      <Card>
        <CardHeader>
          <CardTitle>Z-Axis 纵深层级</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-5">
            {DEPTH_PLANES.map((p) => (
              <div
                key={p.z}
                className={cn(
                  "flex flex-col justify-between gap-7 rounded-card p-3.5",
                  p.cls
                )}
              >
                <span className="font-mono text-xs opacity-75">{p.z}</span>
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold">{p.name}</div>
                  <div className="text-xs opacity-70">{p.role}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>语义色与状态色</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {COLOR_ROLES.map((c) => (
                <div
                  key={c.name}
                  className={cn(
                    "flex h-14 items-end rounded-control px-3 py-2 text-xs font-medium",
                    c.cls
                  )}
                >
                  {c.name}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>语义圆角</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2.5">
            {SHAPE_TOKENS.map((r) => (
              <div
                key={r.name}
                className="flex flex-col gap-2 rounded-control border border-border/70 bg-surface-container-low p-2.5 shadow-well"
              >
                <div
                  className={cn(
                    "h-8 w-full border border-border bg-tactile-surface shadow-raised",
                    r.cls
                  )}
                />
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="truncate">{r.name.replace("rounded-", "")}</span>
                  <span className="text-muted-foreground">{r.px}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
