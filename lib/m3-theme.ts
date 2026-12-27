/**
 * M3 dynamic color → shadcn semantic tokens.
 *
 * One seed color in, a complete light + dark token set out. Uses Google's
 * material-color-utilities (HCT color space) so contrast is guaranteed by
 * construction. Works in Node (build-time `npm run theme`) and in the browser
 * (runtime <ThemeProvider seed>).
 *
 * Mapping philosophy ("soft & friendly"):
 *  - Surfaces are separated by tonal elevation (surface-container-*) instead of
 *    heavy borders or shadows.
 *  - Light mode: page = surface-container-low, cards/popovers = lowest (white-ish),
 *    so content "lifts" off a softly tinted page.
 *  - Dark mode: page = surface, cards step *up* in tone (lighter = higher).
 */
import {
  argbFromHex,
  Blend,
  DynamicScheme,
  Hct,
  hexFromArgb,
  SchemeContent,
  SchemeExpressive,
  SchemeFidelity,
  SchemeMonochrome,
  SchemeNeutral,
  SchemeTonalSpot,
  SchemeVibrant,
  TonalPalette,
} from "@material/material-color-utilities"

export type ThemeVariant =
  | "tonal-spot"
  | "neutral"
  | "vibrant"
  | "expressive"
  | "fidelity"
  | "content"
  | "monochrome"

export interface ThemeOptions {
  /** M3 scheme variant. `tonal-spot` (default) is the calm, friendly M3 default. */
  variant?: ThemeVariant
  /** -1 (reduced) … 0 (standard) … 1 (high contrast). */
  contrast?: number
  /** Status colors; harmonized toward the seed so they feel like one family. */
  status?: { success?: string; warning?: string; info?: string }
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
  success: "#2E9D5B",
  warning: "#D9932B",
  info: "#2F80ED",
}

const SCHEMES: Record<
  ThemeVariant,
  new (source: Hct, isDark: boolean, contrast: number) => DynamicScheme
> = {
  "tonal-spot": SchemeTonalSpot,
  neutral: SchemeNeutral,
  vibrant: SchemeVibrant,
  expressive: SchemeExpressive,
  fidelity: SchemeFidelity,
  content: SchemeContent,
  monochrome: SchemeMonochrome,
}

const hex = (argb: number) => hexFromArgb(argb)

function statusTokens(
  name: string,
  color: string,
  seedArgb: number,
  isDark: boolean
): ThemeTokens {
  const harmonized = Blend.harmonize(argbFromHex(color), seedArgb)
  const p = TonalPalette.fromInt(harmonized)
  return isDark
    ? {
        [name]: hex(p.tone(80)),
        [`${name}-foreground`]: hex(p.tone(20)),
        [`${name}-container`]: hex(p.tone(30)),
        [`${name}-container-foreground`]: hex(p.tone(90)),
      }
    : {
        [name]: hex(p.tone(40)),
        [`${name}-foreground`]: hex(p.tone(100)),
        [`${name}-container`]: hex(p.tone(90)),
        [`${name}-container-foreground`]: hex(p.tone(10)),
      }
}

function schemeTokens(s: DynamicScheme, isDark: boolean): ThemeTokens {
  // Mode-dependent surface roles (see mapping philosophy above).
  const page = isDark ? s.surface : s.surfaceContainerLow
  const card = isDark ? s.surfaceContainerLow : s.surfaceContainerLowest
  const popover = isDark ? s.surfaceContainer : s.surfaceContainerLowest
  const muted = isDark ? s.surfaceContainerHigh : s.surfaceContainer
  const accent = isDark ? s.surfaceContainerHighest : s.surfaceContainerHigh
  const sidebar = isDark ? s.surfaceContainerLowest : s.surfaceContainer

  return {
    // ── shadcn core ────────────────────────────────────────────────
    background: hex(page),
    foreground: hex(s.onSurface),
    card: hex(card),
    "card-foreground": hex(s.onSurface),
    popover: hex(popover),
    "popover-foreground": hex(s.onSurface),
    primary: hex(s.primary),
    "primary-foreground": hex(s.onPrimary),
    secondary: hex(s.secondaryContainer),
    "secondary-foreground": hex(s.onSecondaryContainer),
    muted: hex(muted),
    "muted-foreground": hex(s.onSurfaceVariant),
    accent: hex(accent),
    "accent-foreground": hex(s.onSurface),
    destructive: hex(s.error),
    "destructive-foreground": hex(s.onError),
    // Soft style: hairlines are subtler than M3's outline-variant; inputs keep
    // outline-variant so form fields still read as interactive.
    border: hex(s.surfaceContainerHighest),
    input: hex(s.outlineVariant),
    ring: hex(s.primary),

    // ── charts ─────────────────────────────────────────────────────
    "chart-1": hex(s.primary),
    "chart-2": hex(s.tertiary),
    "chart-3": hex(s.secondary),
    "chart-4": hex(isDark ? s.primaryFixedDim : s.primaryContainer),
    "chart-5": hex(isDark ? s.tertiaryFixedDim : s.tertiaryContainer),

    // ── sidebar ────────────────────────────────────────────────────
    sidebar: hex(sidebar),
    "sidebar-foreground": hex(s.onSurface),
    "sidebar-primary": hex(s.primary),
    "sidebar-primary-foreground": hex(s.onPrimary),
    "sidebar-accent": hex(s.secondaryContainer),
    "sidebar-accent-foreground": hex(s.onSecondaryContainer),
    "sidebar-border": hex(s.outlineVariant),
    "sidebar-ring": hex(s.primary),

    // ── M3 extended roles (tonal elevation, containers) ───────────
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
    "destructive-container": hex(s.errorContainer),
    "destructive-container-foreground": hex(s.onErrorContainer),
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
  const variant = options.variant ?? "tonal-spot"
  const contrast = options.contrast ?? 0
  const status = { ...DEFAULT_STATUS, ...options.status }
  const seedArgb = argbFromHex(seed)
  const source = Hct.fromInt(seedArgb)
  const Scheme = SCHEMES[variant]

  const build = (isDark: boolean): ThemeTokens => ({
    ...schemeTokens(new Scheme(source, isDark, contrast), isDark),
    ...statusTokens("success", status.success, seedArgb, isDark),
    ...statusTokens("warning", status.warning, seedArgb, isDark),
    ...statusTokens("info", status.info, seedArgb, isDark),
  })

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
