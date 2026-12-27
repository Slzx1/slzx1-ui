/**
 * Origin-aware light/dark theme transition using the View Transitions API.
 *
 * - Pointer click: circular clip-path wave expanding directly from the button.
 * - Keyboard (`D`): soft full-page crossfade.
 * - `prefers-reduced-motion: reduce` or unsupported browsers: graceful fallback.
 *
 * Updates `document.documentElement.classList` synchronously inside the
 * `startViewTransition` callback (because `next-themes` applies the class in a
 * passive `useEffect`, which would otherwise miss the View Transition snapshot).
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
    const endRadius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y)
    )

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
            duration: 420,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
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
