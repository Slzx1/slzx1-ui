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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PresencePreset } from "@/lib/motion"
import { cn } from "@/lib/utils"

const SEGMENT_OPTIONS = [
  { value: "day", label: "今日" },
  { value: "week", label: "本周" },
  { value: "month", label: "本月" },
  { value: "quarter", label: "季度" },
] as const

const STEPS = [
  { title: "01 · 视觉理解", body: "顶光与纵深直接区分可点击与可输入区域。" },
  { title: "02 · 物理操作", body: "按下时阴影收起并微下陷，给予即时触感。" },
  { title: "03 · 过渡与结果", body: "弹簧可随时打断折返，结果状态明确回执。" },
]

const INITIAL_ITEMS = [
  { id: 1, title: "微立体按钮材质", tag: "Depth" },
  { id: 2, title: "HCT 种子取色", tag: "Color" },
  { id: 3, title: "SharedAxis 切换", tag: "Motion" },
]

export function MotionSection() {
  const [period, setPeriod] =
    React.useState<(typeof SEGMENT_OPTIONS)[number]["value"]>("week")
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
    setItems((prev) => [{ id, title: `新增条目 #${id}`, tag: "New" }, ...prev])
  }

  function shuffleItems() {
    setItems((prev) => [...prev].sort(() => Math.random() - 0.5))
  }

  return (
    <section id="motion" className="scroll-mt-20 space-y-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-heading text-xl font-semibold tracking-tight">
          03 · Motion
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          150 / 250 / 400ms · exit 0.7× · spring physics
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>SharedPill &amp; NumberTicker</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <SharedPillGroup
              options={SEGMENT_OPTIONS}
              value={period}
              onValueChange={(next) => {
                setPeriod(next)
                const map = { day: 342, week: 1284, month: 5490, quarter: 18920 }
                setMetric(map[next])
              }}
            />

            <div className="flex items-end justify-between rounded-card border border-border/80 bg-surface-container-low p-4 shadow-well">
              <div>
                <p className="text-xs text-muted-foreground">活跃事件</p>
                <div className="font-heading text-3xl font-semibold tracking-tight">
                  <NumberTicker value={metric} />
                </div>
              </div>
              <div className="flex gap-1.5">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setMetric((m) => Math.max(0, m - 125))}
                >
                  -125
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setMetric((m) => m + 250)}
                >
                  +250
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SharedAxis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="min-h-22 rounded-card border border-border/80 bg-surface-container-low p-4 shadow-well">
              <SharedAxisSwitch activeKey={step} direction={dir}>
                <div className="space-y-1">
                  <div className="text-sm font-medium">{STEPS[step].title}</div>
                  <p className="text-sm text-muted-foreground">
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
                  variant="outline"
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

        <Card>
          <CardHeader>
            <CardTitle>Collapse &amp; Presence</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-card border border-border bg-surface-container-low shadow-well">
              <button
                type="button"
                onClick={() => setDisclosureOpen((v) => !v)}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium"
                aria-expanded={disclosureOpen}
              >
                <span>无回弹展开（bounce: 0）</span>
                <ChevronDownIcon
                  className={cn(
                    "size-4 text-muted-foreground transition-transform duration-base ease-standard",
                    disclosureOpen && "rotate-180"
                  )}
                />
              </button>
              <Collapse open={disclosureOpen}>
                <div className="border-t border-border px-3.5 py-2.5 text-xs text-muted-foreground">
                  springs.baseFlat：可中途折返，不引发下方内容抖动。
                </div>
              </Collapse>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowCard((v) => !v)}
                >
                  {showCard ? "隐藏" : "显示"}
                </Button>
                {(["scale", "slide-up", "fade"] as const).map((p) => (
                  <Button
                    key={p}
                    size="xs"
                    variant={preset === p ? "secondary" : "ghost"}
                    onClick={() => setPreset(p)}
                  >
                    {p}
                  </Button>
                ))}
              </div>
              <div className="min-h-12">
                <Presence show={showCard} preset={preset}>
                  <div className="rounded-control border border-primary/20 bg-primary-container px-3.5 py-2.5 font-mono text-xs text-primary-container-foreground">
                    preset=&quot;{preset}&quot;
                  </div>
                </Presence>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AnimatedList</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={addItem}>
                <PlusIcon data-icon="inline-start" />
                新增
              </Button>
              <Button size="sm" variant="outline" onClick={shuffleItems}>
                <ShuffleIcon data-icon="inline-start" />
                重排
              </Button>
            </div>

            <AnimatedList>
              {items.map((item) => (
                <AnimatedListItem
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-control border border-border bg-tactile-surface px-3 py-2 text-sm shadow-raised"
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{item.tag}</Badge>
                    <span>{item.title}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`删除 ${item.title}`}
                    onClick={() =>
                      setItems((prev) => prev.filter((x) => x.id !== item.id))
                    }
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
