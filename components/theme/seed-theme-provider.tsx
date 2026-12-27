"use client"

/**
 * Runtime seed-color theming (optional).
 *
 * The build-time theme (app/theme.css) is always the default. This provider
 * lets end users pick another seed at runtime: it generates the full M3 token
 * set in the browser and injects it as a <style> tag that overrides the
 * stylesheet, for both light and dark — no flash, no per-mode wiring.
 */
import * as React from "react"

import {
  DEFAULT_SEED,
  generateTheme,
  themeToCss,
  type ThemeVariant,
} from "@/lib/m3-theme"

const STORAGE_KEY = "slzx1-seed-theme"
const STYLE_ID = "slzx1-seed-theme"

interface SeedThemeState {
  /** `null` = use the build-time theme from theme.css */
  seed: string | null
  variant: ThemeVariant
}

interface SeedThemeContextValue extends SeedThemeState {
  setSeed: (seed: string | null) => void
  setVariant: (variant: ThemeVariant) => void
  reset: () => void
}

const DEFAULT_STATE: SeedThemeState = { seed: null, variant: "tonal-spot" }
const SeedThemeContext = React.createContext<SeedThemeContextValue | null>(null)

// Tiny external store so localStorage hydration is SSR-safe without setState in useEffect.
let cachedRaw: string | null = null
let cachedState: SeedThemeState = DEFAULT_STATE
const listeners = new Set<() => void>()

function emitChange() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) emitChange()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function getClientSnapshot(): SeedThemeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) return cachedState
    cachedRaw = raw
    cachedState = raw ? (JSON.parse(raw) as SeedThemeState) : DEFAULT_STATE
    return cachedState
  } catch {
    return DEFAULT_STATE
  }
}

function getServerSnapshot(): SeedThemeState {
  return DEFAULT_STATE
}

function persistState(next: SeedThemeState) {
  try {
    if (next.seed) {
      const raw = JSON.stringify(next)
      localStorage.setItem(STORAGE_KEY, raw)
      cachedRaw = raw
      cachedState = next
    } else {
      localStorage.removeItem(STORAGE_KEY)
      cachedRaw = null
      cachedState = DEFAULT_STATE
    }
  } catch {
    cachedState = next
  }
  emitChange()
}

function writeStyle(state: SeedThemeState) {
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (!state.seed) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement("style")
    el.id = STYLE_ID
    document.head.appendChild(el)
  }
  el.textContent = themeToCss(
    generateTheme(state.seed, { variant: state.variant })
  )
}

export function SeedThemeProvider({
  children,
  persist = true,
}: {
  children: React.ReactNode
  /** Remember the user's choice in localStorage. */
  persist?: boolean
}) {
  const stored = React.useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  )
  const [memoryState, setMemoryState] = React.useState<SeedThemeState>(DEFAULT_STATE)
  const state = persist ? stored : memoryState

  React.useEffect(() => {
    writeStyle(state)
  }, [state])

  const update = React.useCallback(
    (updater: (prev: SeedThemeState) => SeedThemeState) => {
      if (persist) {
        persistState(updater(getClientSnapshot()))
      } else {
        setMemoryState(updater)
      }
    },
    [persist]
  )

  const value = React.useMemo<SeedThemeContextValue>(
    () => ({
      ...state,
      setSeed: (seed) => update((s) => ({ ...s, seed })),
      setVariant: (variant) =>
        update((s) => ({ ...s, variant, seed: s.seed ?? DEFAULT_SEED })),
      reset: () => update(() => DEFAULT_STATE),
    }),
    [state, update]
  )

  return (
    <SeedThemeContext.Provider value={value}>
      {children}
    </SeedThemeContext.Provider>
  )
}

export function useSeedTheme() {
  const ctx = React.useContext(SeedThemeContext)
  if (!ctx) {
    throw new Error("useSeedTheme must be used within <SeedThemeProvider>")
  }
  return ctx
}
