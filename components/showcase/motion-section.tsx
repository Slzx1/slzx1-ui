"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  PlusIcon,
  ShuffleIcon,
  Trash2Icon,
} from "lucide-react"

import { AnimatedList, AnimatedListItem } from "@/components/motion/animated-list"
import { Collapse } from "@/components/motion/collapse"
import { NumberTicker } from "@/components/motion/number-ticker"
import { Presence } from "@/components/motion/presence"
import {
  SharedAxisSwitch,
  SharedPillGroup,
} from "@/components/motion/shared-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { PresencePreset } from "@/lib/motion"
import { cn } from "@/lib/utils"

const SEGMENT_OPTIONS = [
  { value: "day", label: "今日" },
  { value: "week", label: "本周" },
  { value: "month", label: "本月" },
  { value: "quarter", label: "季度" },
] as const

const STEPS = [
  {
    title: "1. 选择种子色",
    body: "提供一个十六进制颜色，HCT 算法会自动生成亮色与暗色两套高对比度语义变量。",
  },
  {
    title: "2. 安装组件或区块",
    body: "执行 npx shadcn add @slzx1/button 等命令，源码直接进入你的仓库，完全可改。",
  },
  {
    title: "3. 动效辅助理解",
    body: "位移与布局交给弹簧物理（可打断折返），淡入淡出交给 M3 缓动曲线，开启减弱动效时自动降级。",
  },
]

const INITIAL_ITEMS = [
  { id: 1, title: "完善 Button loading 态", tag: "UI" },
  { id: 2, title: "接入 M3 种子色生成器", tag: "Theme" },
  { id: 3, title: "补充 SharedAxis 切换动画", tag: "Motion" },
]

export function MotionSection() {
  const [period, setPeriod] = React.useState<(typeof SEGMENT_OPTIONS)[number]["value"]>("week")
  const [step, setStep] = React.useState(0)
  const [dir, setDir] = React.useState<1 | -1>(1)
  const [disclosureOpen, setDisclosureOpen] = React.useState(true)
  const [showCard, setShowCard] = React.useState(true)
  const [preset, setPreset] = React.useState<PresencePreset>("scale")
  const [items, setItems] = React.useState(INITIAL_ITEMS)
  const nextId = React.useRef(4)
  const [metric, setMetric] = React.useState(1284)

  function goStep(delta: 1 | -1) {
    const target = Math.max(0, Math.min(STEPS.length - 1, step + delta))
    if (target === step) return
    setDir(delta)
    setStep(target)
  }

  function addItem() {
    const id = nextId.current++
    setItems((prev) => [{ id, title: `新增任务 #${id}`, tag: "New" }, ...prev])
  }

  function shuffleItems() {
    setItems((prev) => [...prev].sort(() => Math.random() - 0.5))
  }

  return (
    <section id="motion" className="scroll-mt-20 space-y-6">
      <div className="space-y-1">
        <Badge variant="tonal">03 · Motion</Badge>
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          动效原语：M3 分类 × 弹簧物理
        </h2>
        <p className="text-sm text-muted-foreground">
          三档时长（fast 150ms / base 250ms / slow 400ms，退场 0.7×）。位移与布局用可打断的 Spring，透明度用 M3 缓动；系统开启减弱动效时自动保留淡入淡出、关闭位移。
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* SharedPillGroup + NumberTicker */}
        <Card>
          <CardHeader>
            <CardTitle>SharedPillGroup &amp; NumberTicker</CardTitle>
            <CardDescription>
              容器变换（layoutId 弹簧滑块）+ 数值弹性插值，快速连续点击可平滑折返。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <SharedPillGroup
              options={SEGMENT_OPTIONS}
              value={period}
              onValueChange={(next) => {
                setPeriod(next)
                const map = { day: 342, week: 1284, month: 5490, quarter: 18920 }
                setMetric(map[next])
              }}
            />

            <div className="flex items-end justify-between rounded-card bg-surface-container-low p-4">
              <div>
                <p className="text-xs text-muted-foreground">活跃事件数</p>
                <div className="font-heading text-3xl font-semibold tracking-tight">
                  <NumberTicker value={metric} />
                </div>
              </div>
              <div className="flex gap-1.5">
                <Button size="sm" variant="outline" onClick={() => setMetric((m) => Math.max(0, m - 125))}>
                  -125
                </Button>
                <Button size="sm" variant="tonal" onClick={() => setMetric((m) => m + 250)}>
                  +250
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SharedAxisSwitch */}
        <Card>
          <CardHeader>
            <CardTitle>SharedAxisSwitch（共享轴过渡）</CardTitle>
            <CardDescription>
              步骤条、向导、日期翻页：沿 X 轴带方向感切换，强化前后空间关系。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="min-h-24 rounded-card bg-surface-container-low p-4">
              <SharedAxisSwitch activeKey={step} direction={dir}>
                <div className="space-y-1.5">
                  <div className="text-sm font-medium">{STEPS[step].title}</div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {STEPS[step].body}
                  </p>
                </div>
              </SharedAxisSwitch>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                {STEPS.map((s, i) => (
                  <span
                    key={s.title}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-base",
                      i === step ? "w-6 bg-primary" : "w-1.5 bg-outline-variant"
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={step === 0}
                  onClick={() => goStep(-1)}
                >
                  <ArrowLeftIcon data-icon="inline-start" />
                  上一步
                </Button>
                <Button
                  size="sm"
                  variant="tonal"
                  disabled={step === STEPS.length - 1}
                  onClick={() => goStep(1)}
                >
                  下一步
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Collapse & Presence */}
        <Card>
          <CardHeader>
            <CardTitle>Collapse &amp; Presence</CardTitle>
            <CardDescription>
              无回弹高度展开收起 + 统一进退场预设（fade / scale / slide-up）。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-card border border-border">
              <button
                type="button"
                onClick={() => setDisclosureOpen((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium"
                aria-expanded={disclosureOpen}
              >
                <span>为什么高度动画关闭回弹（bounce: 0）？</span>
                <ChevronDownIcon
                  className={cn(
                    "size-4 text-muted-foreground transition-transform duration-base ease-standard",
                    disclosureOpen && "rotate-180"
                  )}
                />
              </button>
              <Collapse open={disclosureOpen}>
                <div className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                  带回弹的高度展开会导致下方内容跟着抖动，用 springs.baseFlat 可以兼顾可打断性与克制感。
                </div>
              </Collapse>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => setShowCard((v) => !v)}>
                  {showCard ? "隐藏卡片" : "显示卡片"}
                </Button>
                {(["scale", "slide-up", "fade"] as const).map((p) => (
                  <Button
                    key={p}
                    size="xs"
                    variant={preset === p ? "tonal" : "ghost"}
                    onClick={() => setPreset(p)}
                  >
                    {p}
                  </Button>
                ))}
              </div>
              <div className="min-h-14">
                <Presence show={showCard} preset={preset}>
                  <div className="rounded-card bg-primary-container px-4 py-3 text-sm text-primary-container-foreground">
                    当前预设：<code className="font-mono font-medium">{preset}</code>（退场速度 = 进场 × 0.7）
                  </div>
                </Presence>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AnimatedList */}
        <Card>
          <CardHeader>
            <CardTitle>AnimatedList（布局弹簧）</CardTitle>
            <CardDescription>
              增删与重排自动补间，不需要手写高度或坐标计算。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Button size="sm" variant="tonal" onClick={addItem}>
                <PlusIcon data-icon="inline-start" />
                新增
              </Button>
              <Button size="sm" variant="outline" onClick={shuffleItems}>
                <ShuffleIcon data-icon="inline-start" />
                打乱顺序
              </Button>
            </div>

            <AnimatedList>
              {items.map((item) => (
                <AnimatedListItem
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-control border border-border bg-card px-3 py-2 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{item.tag}</Badge>
                    <span>{item.title}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`删除 ${item.title}`}
                    onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                  >
                    <Trash2Icon className="text-muted-foreground" />
                  </Button>
                </AnimatedListItem>
              ))}
            </AnimatedList>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
