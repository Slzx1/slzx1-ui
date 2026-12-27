"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const SURFACE_LADDER = [
  { label: "Lowest", token: "bg-surface-container-lowest", note: "亮色卡片底" },
  { label: "Low", token: "bg-surface-container-low", note: "亮色页面底 / 暗色卡片" },
  { label: "Container", token: "bg-surface-container", note: "Tonal 容器 / 侧栏" },
  { label: "High", token: "bg-surface-container-high", note: "Hover / 次级块" },
  { label: "Highest", token: "bg-surface-container-highest", note: "骨架屏 / 强调容器" },
]

const SEMANTIC_SWATCHES = [
  { name: "Primary", bg: "bg-primary", fg: "text-primary-foreground", role: "主操作" },
  {
    name: "Primary Container",
    bg: "bg-primary-container",
    fg: "text-primary-container-foreground",
    role: "柔和主色 / Tonal",
  },
  {
    name: "Secondary",
    bg: "bg-secondary",
    fg: "text-secondary-foreground",
    role: "次级操作",
  },
  {
    name: "Tertiary Container",
    bg: "bg-tertiary-container",
    fg: "text-tertiary-container-foreground",
    role: "补充强调",
  },
  {
    name: "Inverse Surface",
    bg: "bg-inverse-surface",
    fg: "text-inverse-foreground",
    role: "Tooltip / 反色浮层",
  },
  {
    name: "Destructive",
    bg: "bg-destructive",
    fg: "text-destructive-foreground",
    role: "危险确认",
  },
]

const STATUS_SWATCHES = [
  {
    name: "Success",
    solid: "bg-success text-success-foreground",
    soft: "bg-success-container text-success-container-foreground",
  },
  {
    name: "Warning",
    solid: "bg-warning text-warning-foreground",
    soft: "bg-warning-container text-warning-container-foreground",
  },
  {
    name: "Info",
    solid: "bg-info text-info-foreground",
    soft: "bg-info-container text-info-container-foreground",
  },
  {
    name: "Destructive",
    solid: "bg-destructive text-destructive-foreground",
    soft: "bg-destructive-container text-destructive-container-foreground",
  },
]

export function FoundationsSection() {
  return (
    <section id="foundations" className="scroll-mt-20 space-y-6">
      <div className="space-y-1">
        <Badge variant="tonal">01 · Foundations</Badge>
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          基础变量：M3 动态取色、色调层级与形状
        </h2>
        <p className="text-sm text-muted-foreground">
          所有颜色由单个种子色在 HCT 色彩空间实时推导，保证亮/暗模式对比度达标；表面靠色调层级而非重阴影区分。
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>表面色调阶梯（Tonal Surface Elevation）</CardTitle>
          <CardDescription>
            柔和风格的核心：页面、卡片、容器之间用相邻阶梯的色相微差拉开层次。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {SURFACE_LADDER.map((s) => (
              <div
                key={s.label}
                className={cn(
                  "flex flex-col justify-between gap-6 rounded-card border border-border p-3.5",
                  s.token
                )}
              >
                <span className="text-xs font-medium">{s.label}</span>
                <span className="text-xs text-muted-foreground">{s.note}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SEMANTIC_SWATCHES.map((s) => (
              <div
                key={s.name}
                className={cn(
                  "flex flex-col justify-between gap-4 rounded-card p-4",
                  s.bg,
                  s.fg
                )}
              >
                <span className="text-sm font-medium">{s.name}</span>
                <span className="text-xs opacity-80">{s.role}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Harmonized 状态色（自动向种子色微调协调）
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATUS_SWATCHES.map((s) => (
                <div
                  key={s.name}
                  className="overflow-hidden rounded-card border border-border"
                >
                  <div className={cn("px-3 py-2.5 text-xs font-medium", s.solid)}>
                    {s.name}
                  </div>
                  <div className={cn("px-3 py-2 text-xs", s.soft)}>
                    {s.name} Container
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>语义圆角（Shape Tokens）</CardTitle>
            <CardDescription>
              层级越高越圆，禁止在业务代码中手写任意像素圆角。
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { name: "rounded-control", px: "6px", use: "按钮 / 输入框 / 菜单项", cls: "rounded-control" },
              { name: "rounded-card", px: "8px", use: "卡片 / 分组容器", cls: "rounded-card" },
              { name: "rounded-overlay", px: "12px", use: "弹窗 / 弹层 / Toast", cls: "rounded-overlay" },
              { name: "rounded-full", px: "9999px", use: "徽章 / 开关 / 头像", cls: "rounded-full" },
            ].map((r) => (
              <div
                key={r.name}
                className="flex flex-col gap-2.5 rounded-card bg-surface-container-low p-3.5"
              >
                <div
                  className={cn(
                    "h-10 w-full border border-outline-variant bg-card",
                    r.cls
                  )}
                />
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between text-xs">
                    <code className="font-mono font-medium">{r.name}</code>
                    <span className="text-muted-foreground">{r.px}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{r.use}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>阴影与卡片层级</CardTitle>
            <CardDescription>
              阴影只用于浮层；普通卡片通过色调（default / tonal / outlined）区分。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col justify-between gap-4 rounded-card bg-card p-3 shadow-raised">
                <span className="text-xs font-medium">raised</span>
                <span className="text-xs text-muted-foreground">滑块 / 激活 Tab</span>
              </div>
              <div className="flex flex-col justify-between gap-4 rounded-overlay bg-popover p-3 shadow-overlay">
                <span className="text-xs font-medium">overlay</span>
                <span className="text-xs text-muted-foreground">菜单 / Popover</span>
              </div>
              <div className="flex flex-col justify-between gap-4 rounded-overlay bg-popover p-3 shadow-modal">
                <span className="text-xs font-medium">modal</span>
                <span className="text-xs text-muted-foreground">Dialog / Sheet</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Card size="sm" variant="default">
                <CardContent className="text-xs">
                  <div className="font-medium">Card default</div>
                  <div className="text-muted-foreground">抬升表面</div>
                </CardContent>
              </Card>
              <Card size="sm" variant="tonal">
                <CardContent className="text-xs">
                  <div className="font-medium">Card tonal</div>
                  <div className="text-muted-foreground">无边框块</div>
                </CardContent>
              </Card>
              <Card size="sm" variant="outlined">
                <CardContent className="text-xs">
                  <div className="font-medium">Card outlined</div>
                  <div className="text-muted-foreground">透明描边</div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
