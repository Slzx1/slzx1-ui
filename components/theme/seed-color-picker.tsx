"use client"

import * as React from "react"
import { CheckIcon, PaletteIcon, RotateCcwIcon } from "lucide-react"

import { useSeedTheme } from "@/components/theme/seed-theme-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DEFAULT_SEED, type ThemeVariant } from "@/lib/m3-theme"
import { cn } from "@/lib/utils"

const PRESETS = [
  { name: "靛蓝", hex: "#4F6BED" },
  { name: "湖蓝", hex: "#0EA5E9" },
  { name: "青瓷", hex: "#0F766E" },
  { name: "苔绿", hex: "#3F7D45" },
  { name: "琥珀", hex: "#D97706" },
  { name: "陶红", hex: "#D94848" },
  { name: "玫瑰", hex: "#C24B8A" },
  { name: "紫藤", hex: "#7C5CE6" },
] as const

const VARIANTS: { value: ThemeVariant; label: string; hint: string }[] = [
  { value: "tonal-spot", label: "Tonal Spot（默认）", hint: "柔和平衡，M3 默认方案" },
  { value: "neutral", label: "Neutral", hint: "低饱和，极简克制" },
  { value: "vibrant", label: "Vibrant", hint: "更高饱和度，偏活泼" },
  { value: "expressive", label: "Expressive", hint: "色相跳跃，更有表现力" },
  { value: "fidelity", label: "Fidelity", hint: "尽量贴近种子原色" },
  { value: "monochrome", label: "Monochrome", hint: "纯黑白灰单色" },
]

const HEX_RE = /^#[0-9a-fA-F]{6}$/

export function SeedColorPicker({ className }: { className?: string }) {
  const { seed, variant, setSeed, setVariant, reset } = useSeedTheme()
  const activeSeed = (seed ?? DEFAULT_SEED).toUpperCase()
  const [draft, setDraft] = React.useState<string | null>(null)
  const inputValue = draft ?? activeSeed

  function commitHex(next: string) {
    const normalized = (next.startsWith("#") ? next : `#${next}`).toUpperCase()
    if (HEX_RE.test(normalized)) {
      setDraft(null)
      setSeed(normalized)
    } else {
      setDraft(normalized)
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className={cn("gap-2", className)}>
          <span
            className="size-3.5 rounded-full border border-outline-variant bg-primary"
            aria-hidden="true"
          />
          <PaletteIcon className="size-3.5 text-muted-foreground" />
          <span>动态取色</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <PopoverHeader className="flex-row items-start justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <PopoverTitle>M3 动态主题色</PopoverTitle>
            <PopoverDescription>
              输入任意种子色，实时生成亮/暗全套语义色板。
            </PopoverDescription>
          </div>
          {seed && (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={reset}
              title="恢复默认主题"
              aria-label="恢复默认主题"
            >
              <RotateCcwIcon />
            </Button>
          )}
        </PopoverHeader>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-8 gap-1.5" role="radiogroup" aria-label="预设种子色">
            {PRESETS.map((preset) => {
              const selected = activeSeed === preset.hex
              return (
                <button
                  key={preset.hex}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={`${preset.name} ${preset.hex}`}
                  title={`${preset.name} (${preset.hex})`}
                  onClick={() => setSeed(preset.hex)}
                  style={{ backgroundColor: preset.hex }}
                  className={cn(
                    "flex size-7 items-center justify-center rounded-full border border-black/10 transition-transform duration-fast hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none",
                    selected && "ring-2 ring-ring ring-offset-2 ring-offset-popover"
                  )}
                >
                  {selected && <CheckIcon className="size-3.5 text-white drop-shadow-xs" />}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <label
              className="relative flex size-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-control border border-input"
              style={{ backgroundColor: activeSeed }}
              title="拾取自定义颜色"
            >
              <input
                type="color"
                value={activeSeed}
                onChange={(e) => commitHex(e.target.value)}
                aria-label="自定义种子色拾色器"
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </label>
            <Input
              value={inputValue}
              onChange={(e) => commitHex(e.target.value)}
              onBlur={() => setDraft(null)}
              placeholder="#4F6BED"
              aria-label="种子色十六进制值"
              className="font-mono uppercase"
              maxLength={7}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="m3-variant-select" className="text-xs text-muted-foreground">
              M3 配色算法（Variant）
            </Label>
            <Select
              value={variant}
              onValueChange={(v) => setVariant(v as ThemeVariant)}
            >
              <SelectTrigger id="m3-variant-select" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {VARIANTS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    <span className="font-medium">{item.label}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
