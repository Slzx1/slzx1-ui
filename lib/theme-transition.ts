/**
 * Origin-aware light/dark theme transition using the View Transitions API.
 *
 * Fixes mobile & desktop edge cases:
 *  - Computes radius from the max of window/document/visualViewport dimensions
 *    plus an overshoot margin so dynamic mobile toolbars never leave an exposed corner.
 *  - Uses `fill: "forwards"` and a smooth symmetric ease so the ripple never
 *    stalls near the edge or snaps on completion.
 *  - Synchronously toggles `.dark` inside `startViewTransition` before
 *    `next-themes` schedules its passive effect.
 */
import { flushSync } from "react-dom"

export interface ThemeTransitionOrigin {
  x: number
  y: number
}

export function transitionTheme(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  origin?: ThemeTransitionOrigin
) {
  const applyNow = () => {
    const root = document.documentElement
    root.classList.toggle("dark", nextTheme === "dark")
    root.classList.toggle("light", nextTheme === "light")
    root.style.colorScheme = nextTheme
    flushSync(() => setTheme(nextTheme))
  }

  if (typeof document === "undefined") {
    setTheme(nextTheme)
    return
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (reduced || typeof document.startViewTransition !== "function") {
    applyNow()
    return
  }

  const root = document.documentElement

  if (origin) {
    // Cover full snapshot including mobile dynamic browser chrome (lvh > innerHeight).
    const vw = Math.max(
      window.innerWidth,
      root.clientWidth,
      window.visualViewport?.width ?? 0
    )
    const vh =
      Math.max(
        window.innerHeight,
        root.clientHeight,
        window.visualViewport?.height ?? 0
      ) + 160
    const dx = Math.max(origin.x, vw - origin.x)
    const dy = Math.max(origin.y, vh - origin.y)
    const endRadius = Math.ceil(Math.hypot(dx, dy) * 1.2) + 64

    root.dataset.themeTransition = "ripple"

    const transition = document.startViewTransition(applyNow)

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${origin.x}px ${origin.y}px)`,
              `circle(${endRadius}px at ${origin.x}px ${origin.y}px)`,
            ],
          },
          {
            duration: 380,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            fill: "forwards",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
      .catch(() => {})

    transition.finished
      .finally(() => {
        delete root.dataset.themeTransition
      })
      .catch(() => {})
    return
  }

  root.dataset.themeTransition = "fade"
  const transition = document.startViewTransition(applyNow)
  transition.finished
    .finally(() => {
      delete root.dataset.themeTransition
    })
    .catch(() => {})
}
