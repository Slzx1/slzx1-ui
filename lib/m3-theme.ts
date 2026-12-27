/**
 * Dynamic color engine (HCT perceptual math → crisp tactile semantic tokens).
 *
 * Uses Google's material-color-utilities (HCT + Blend.harmonize) strictly for
 * its *color math* (one seed color → contrast-safe light & dark roles), NOT
 * Material You's pastel-washed UI look:
 *  - Neutral surfaces keep ultra-low chroma (2–3) so canvases stay clean and
 *    crisp instead of pastel-tinted.
 *  - Primary preserves the seed's vividness and hue fidelity instead of being
 *    greyed down to M3's muted tonal-spot default.
 *  - Also exports top/bottom micro-gradient stops (`primary-top` / `primary-bottom`)
 *    for subtle top-lit 2.5D tactile buttons.
 */
import {
  argbFromHex,
  Blend,
  DynamicScheme,
  Hct,
  hexFromArgb,
  SchemeExpressive,
  SchemeFidelity,
  SchemeMonochrome,
  SchemeNeutral,
  SchemeTonalSpot,
  SchemeVibrant,
  TonalPalette,
} from "@material/material-color-utilities"

export type ThemeVariant =
  | "crisp"
  | "fidelity"
  | "tonal-spot"
  | "neutral"
  | "vibrant"
  | "expressive"
  | "monochrome"

export interface ThemeOptions {
  /** `crisp` (default) keeps clean neutrals + faithful vivid primary. */
  variant?: ThemeVariant
  /** -1 (reduced) … 0 (standard) … 1 (high contrast). */
  contrast?: number
  /** Status colors; harmonized subtly toward the seed so they feel cohesive. */
  status?: { success?: string; warning?: string; info?: string; destructive?: string }
}

/** Token name (without leading `--`) → hex color. */
export type ThemeTokens = Record<string, string>

export interface GeneratedTheme {
  seed: string
  variant: ThemeVariant
  light: ThemeTokens
  dark: ThemeTokens
}

export const DEFAULT_SEED = "#4F6BED"

const DEFAULT_STATUS = {
  success: "#16A34A",
  warning: "#D97706",
  info: "#2563EB",
  destructive: "#DC2626",
}

const M3_SCHEMES: Record<
  Exclude<ThemeVariant, "crisp">,
  new (source: Hct, isDark: boolean, contrast: number) => DynamicScheme
> = {
  fidelity: SchemeFidelity,
  "tonal-spot": SchemeTonalSpot,
  neutral: SchemeNeutral,
  vibrant: SchemeVibrant,
  expressive: SchemeExpressive,
  monochrome: SchemeMonochrome,
}

const hex = (argb: number) => hexFromArgb(argb)
const hctHex = (h: number, c: number, t: number) => hex(Hct.from(h, c, t).toInt())

function statusTokens(
  name: string,
  color: string,
  seedArgb: number,
  isDark: boolean
): ThemeTokens {
  const harmonized = Blend.harmonize(argbFromHex(color), seedArgb)
  const hct = Hct.fromInt(harmonized)
  const c = Math.max(hct.chroma, 42)
  return isDark
    ? {
        [name]: hctHex(hct.hue, Math.min(c, 68), name === "destructive" ? 50 : 66),
        [`${name}-foreground`]: name === "destructive" ? "#ffffff" : hctHex(hct.hue, 20, 12),
        [`${name}-container`]: hctHex(hct.hue, Math.min(c * 0.55, 32), 20),
        [`${name}-container-foreground`]: hctHex(hct.hue, Math.min(c * 0.75, 48), 86),
      }
    : {
        [name]: hctHex(hct.hue, Math.min(c, 68), 46),
        [`${name}-foreground`]: "#ffffff",
        [`${name}-container`]: hctHex(hct.hue, Math.min(c * 0.45, 28), 95),
        [`${name}-container-foreground`]: hctHex(hct.hue, Math.min(c * 0.85, 58), 32),
      }
}

/**
 * Default "crisp" tactile scheme:
 *  - Ultra-clean neutrals (chroma 2–3.5) with a barely perceptible hint of the seed hue
 *  - Vivid, faithful primary with guaranteed white-text contrast (light) and crisp luminance (dark)
 *  - Dedicated top/bottom stops for subtle top-lit 2.5D control surfaces
 */
function buildCrispTokens(source: Hct, isDark: boolean, contrast: number): ThemeTokens {
  const h = source.hue
  const isAchromatic = source.chroma < 8
  const primaryChroma = isAchromatic ? 0 : Math.min(Math.max(source.chroma, 52), 80)
  // Pure neutral surfaces (chroma 0) give a clean Apple/Craft canvas without
  // CAM16 pastel tinting; primary, containers, rings, and status stay seed-driven.
  const neutralChroma = 0
  const surfaceChroma = 0
  const contrastBoost = Math.max(0, Math.min(1, contrast)) * 6

  const neutral = TonalPalette.fromHueAndChroma(h, neutralChroma)
  const neutralVar = TonalPalette.fromHueAndChroma(h, surfaceChroma)
  const primaryPal = TonalPalette.fromHueAndChroma(h, primaryChroma)
  const secondaryPal = TonalPalette.fromHueAndChroma(h, isAchromatic ? 0 : Math.min(primaryChroma * 0.35, 20))
  const tertiaryPal = TonalPalette.fromHueAndChroma((h + 45) % 360, isAchromatic ? 0 : Math.min(primaryChroma * 0.65, 46))

  if (!isDark) {
    // Clamp tone <= 46 so white text always meets WCAG AA contrast.
    const primaryTone = Math.max(36, Math.min(46, source.tone) - contrastBoost)
    const primaryTop = Math.min(54, primaryTone + 6)
    const primaryBottom = Math.max(28, primaryTone - 5)

    return {
      // ── shadcn core ────────────────────────────────────────────────
      background: hex(neutral.tone(97)),
      foreground: hex(neutral.tone(11)),
      card: "#ffffff",
      "card-foreground": hex(neutral.tone(11)),
      popover: "#ffffff",
      "popover-foreground": hex(neutral.tone(11)),
      primary: hex(primaryPal.tone(primaryTone)),
      "primary-top": hex(primaryPal.tone(primaryTop)),
      "primary-bottom": hex(primaryPal.tone(primaryBottom)),
      "primary-foreground": "#ffffff",
      secondary: hex(neutral.tone(94)),
      "secondary-foreground": hex(neutral.tone(18)),
      muted: hex(neutral.tone(93)),
      "muted-foreground": hex(neutralVar.tone(42)),
      accent: hex(neutral.tone(94)),
      "accent-foreground": hex(neutral.tone(11)),
      border: hex(neutralVar.tone(87 - contrastBoost)),
      input: hex(neutralVar.tone(81 - contrastBoost)),
      ring: hex(primaryPal.tone(primaryTone)),

      // ── charts ─────────────────────────────────────────────────────
      "chart-1": hex(primaryPal.tone(primaryTone)),
      "chart-2": hex(tertiaryPal.tone(50)),
      "chart-3": hex(secondaryPal.tone(45)),
      "chart-4": hex(primaryPal.tone(72)),
      "chart-5": hex(tertiaryPal.tone(74)),

      // ── sidebar ────────────────────────────────────────────────────
      sidebar: hex(neutral.tone(95)),
      "sidebar-foreground": hex(neutral.tone(14)),
      "sidebar-primary": hex(primaryPal.tone(primaryTone)),
      "sidebar-primary-foreground": "#ffffff",
      "sidebar-accent": hex(neutral.tone(91)),
      "sidebar-accent-foreground": hex(neutral.tone(12)),
      "sidebar-border": hex(neutralVar.tone(88)),
      "sidebar-ring": hex(primaryPal.tone(primaryTone)),

      // ── Surface & tactile elevation ladder ─────────────────────────
      surface: hex(neutral.tone(98)),
      "surface-dim": hex(neutral.tone(92)),
      "surface-bright": "#ffffff",
      "surface-container-lowest": "#ffffff",
      "surface-container-low": hex(neutral.tone(96)),
      "surface-container": hex(neutral.tone(93)),
      "surface-container-high": hex(neutral.tone(90)),
      "surface-container-highest": hex(neutral.tone(86)),
      "primary-container": hex(primaryPal.tone(95)),
      "primary-container-foreground": hex(primaryPal.tone(32)),
      tertiary: hex(tertiaryPal.tone(48)),
      "tertiary-foreground": "#ffffff",
      "tertiary-container": hex(tertiaryPal.tone(95)),
      "tertiary-container-foreground": hex(tertiaryPal.tone(32)),
      outline: hex(neutralVar.tone(60)),
      "outline-variant": hex(neutralVar.tone(84)),
      "inverse-surface": hex(neutral.tone(14)),
      "inverse-foreground": hex(neutral.tone(96)),
      "inverse-primary": hex(primaryPal.tone(74)),
      scrim: "#090a0d",
      "shadow-color": hex(neutral.tone(10)),
    }
  }

  // Dark mode: deep neutral obsidian surfaces + luminous AA-contrast primary
  const primaryTone = Math.max(48, Math.min(56, 53 + contrastBoost * 0.5))
  const primaryTop = Math.min(64, primaryTone + 6)
  const primaryBottom = Math.max(40, primaryTone - 5)

  return {
    background: hex(neutral.tone(6)),
    foreground: hex(neutral.tone(94)),
    card: hex(neutral.tone(11)),
    "card-foreground": hex(neutral.tone(94)),
    popover: hex(neutral.tone(14)),
    "popover-foreground": hex(neutral.tone(94)),
    primary: hex(primaryPal.tone(primaryTone)),
    "primary-top": hex(primaryPal.tone(primaryTop)),
    "primary-bottom": hex(primaryPal.tone(primaryBottom)),
    "primary-foreground": "#ffffff",
    secondary: hex(neutral.tone(17)),
    "secondary-foreground": hex(neutral.tone(92)),
    muted: hex(neutral.tone(14)),
    "muted-foreground": hex(neutralVar.tone(64)),
    accent: hex(neutral.tone(18)),
    "accent-foreground": hex(neutral.tone(95)),
    border: hex(neutralVar.tone(21 + contrastBoost)),
    input: hex(neutralVar.tone(25 + contrastBoost)),
    ring: hex(primaryPal.tone(primaryTone + 8)),

    "chart-1": hex(primaryPal.tone(primaryTone + 6)),
    "chart-2": hex(tertiaryPal.tone(68)),
    "chart-3": hex(secondaryPal.tone(62)),
    "chart-4": hex(primaryPal.tone(42)),
    "chart-5": hex(tertiaryPal.tone(44)),

    sidebar: hex(neutral.tone(8)),
    "sidebar-foreground": hex(neutral.tone(92)),
    "sidebar-primary": hex(primaryPal.tone(primaryTone)),
    "sidebar-primary-foreground": "#ffffff",
    "sidebar-accent": hex(neutral.tone(16)),
    "sidebar-accent-foreground": hex(neutral.tone(95)),
    "sidebar-border": hex(neutralVar.tone(19)),
    "sidebar-ring": hex(primaryPal.tone(primaryTone + 8)),

    surface: hex(neutral.tone(6)),
    "surface-dim": hex(neutral.tone(4)),
    "surface-bright": hex(neutral.tone(17)),
    "surface-container-lowest": hex(neutral.tone(4)),
    "surface-container-low": hex(neutral.tone(9)),
    "surface-container": hex(neutral.tone(13)),
    "surface-container-high": hex(neutral.tone(17)),
    "surface-container-highest": hex(neutral.tone(22)),
    "primary-container": hex(primaryPal.tone(20)),
    "primary-container-foreground": hex(primaryPal.tone(88)),
    tertiary: hex(tertiaryPal.tone(70)),
    "tertiary-foreground": hex(tertiaryPal.tone(12)),
    "tertiary-container": hex(tertiaryPal.tone(22)),
    "tertiary-container-foreground": hex(tertiaryPal.tone(88)),
    outline: hex(neutralVar.tone(44)),
    "outline-variant": hex(neutralVar.tone(26)),
    "inverse-surface": hex(neutral.tone(94)),
    "inverse-foreground": hex(neutral.tone(12)),
    "inverse-primary": hex(primaryPal.tone(42)),
    scrim: "#000000",
    "shadow-color": "#000000",
  }
}

function buildM3SchemeTokens(s: DynamicScheme, isDark: boolean): ThemeTokens {
  const page = isDark ? s.surface : s.surfaceContainerLow
  const card = isDark ? s.surfaceContainerLow : s.surfaceContainerLowest
  const popover = isDark ? s.surfaceContainer : s.surfaceContainerLowest
  const muted = isDark ? s.surfaceContainerHigh : s.surfaceContainer
  const accent = isDark ? s.surfaceContainerHighest : s.surfaceContainerHigh
  const sidebar = isDark ? s.surfaceContainerLowest : s.surfaceContainer

  const pHct = Hct.fromInt(s.primary)

  return {
    background: hex(page),
    foreground: hex(s.onSurface),
    card: hex(card),
    "card-foreground": hex(s.onSurface),
    popover: hex(popover),
    "popover-foreground": hex(s.onSurface),
    primary: hex(s.primary),
    "primary-top": hctHex(pHct.hue, pHct.chroma, Math.min(92, pHct.tone + 5)),
    "primary-bottom": hctHex(pHct.hue, pHct.chroma, Math.max(12, pHct.tone - 4)),
    "primary-foreground": hex(s.onPrimary),
    secondary: hex(s.secondaryContainer),
    "secondary-foreground": hex(s.onSecondaryContainer),
    muted: hex(muted),
    "muted-foreground": hex(s.onSurfaceVariant),
    accent: hex(accent),
    "accent-foreground": hex(s.onSurface),
    border: hex(s.surfaceContainerHighest),
    input: hex(s.outlineVariant),
    ring: hex(s.primary),

    "chart-1": hex(s.primary),
    "chart-2": hex(s.tertiary),
    "chart-3": hex(s.secondary),
    "chart-4": hex(isDark ? s.primaryFixedDim : s.primaryContainer),
    "chart-5": hex(isDark ? s.tertiaryFixedDim : s.tertiaryContainer),

    sidebar: hex(sidebar),
    "sidebar-foreground": hex(s.onSurface),
    "sidebar-primary": hex(s.primary),
    "sidebar-primary-foreground": hex(s.onPrimary),
    "sidebar-accent": hex(s.secondaryContainer),
    "sidebar-accent-foreground": hex(s.onSecondaryContainer),
    "sidebar-border": hex(s.outlineVariant),
    "sidebar-ring": hex(s.primary),

    surface: hex(s.surface),
    "surface-dim": hex(s.surfaceDim),
    "surface-bright": hex(s.surfaceBright),
    "surface-container-lowest": hex(s.surfaceContainerLowest),
    "surface-container-low": hex(s.surfaceContainerLow),
    "surface-container": hex(s.surfaceContainer),
    "surface-container-high": hex(s.surfaceContainerHigh),
    "surface-container-highest": hex(s.surfaceContainerHighest),
    "primary-container": hex(s.primaryContainer),
    "primary-container-foreground": hex(s.onPrimaryContainer),
    tertiary: hex(s.tertiary),
    "tertiary-foreground": hex(s.onTertiary),
    "tertiary-container": hex(s.tertiaryContainer),
    "tertiary-container-foreground": hex(s.onTertiaryContainer),
    outline: hex(s.outline),
    "outline-variant": hex(s.outlineVariant),
    "inverse-surface": hex(s.inverseSurface),
    "inverse-foreground": hex(s.inverseOnSurface),
    "inverse-primary": hex(s.inversePrimary),
    scrim: hex(s.scrim),
    "shadow-color": hex(s.shadow),
  }
}

export function generateTheme(
  seed: string = DEFAULT_SEED,
  options: ThemeOptions = {}
): GeneratedTheme {
  const variant = options.variant ?? "crisp"
  const contrast = options.contrast ?? 0
  const status = { ...DEFAULT_STATUS, ...options.status }
  const seedArgb = argbFromHex(seed)
  const source = Hct.fromInt(seedArgb)

  const build = (isDark: boolean): ThemeTokens => {
    const base =
      variant === "crisp"
        ? buildCrispTokens(source, isDark, contrast)
        : buildM3SchemeTokens(new M3_SCHEMES[variant](source, isDark, contrast), isDark)

    return {
      ...base,
      ...statusTokens("destructive", status.destructive, seedArgb, isDark),
      ...statusTokens("success", status.success, seedArgb, isDark),
      ...statusTokens("warning", status.warning, seedArgb, isDark),
      ...statusTokens("info", status.info, seedArgb, isDark),
    }
  }

  return { seed, variant, light: build(false), dark: build(true) }
}

/** Serialize to CSS custom properties. */
export function themeToCss(
  theme: GeneratedTheme,
  selectors = { light: ":root", dark: ".dark" }
): string {
  const block = (sel: string, tokens: ThemeTokens) =>
    `${sel} {\n${Object.entries(tokens)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join("\n")}\n}`
  return `${block(selectors.light, theme.light)}\n\n${block(selectors.dark, theme.dark)}\n`
}

/** Runtime: write tokens as inline custom properties on an element. */
export function applyTokens(el: HTMLElement, tokens: ThemeTokens) {
  for (const [k, v] of Object.entries(tokens)) el.style.setProperty(`--${k}`, v)
}

/** Runtime: remove inline tokens (fall back to the stylesheet theme). */
export function clearTokens(el: HTMLElement, tokens: ThemeTokens) {
  for (const k of Object.keys(tokens)) el.style.removeProperty(`--${k}`)
}
