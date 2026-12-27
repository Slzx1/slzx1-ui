/**
 * Generates registry.json from our source files + registry/theme.generated.json,
 * then builds public/r/*.json via `shadcn build`.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

const root = resolve(import.meta.dirname, "..")
const generatedTheme = JSON.parse(
  readFileSync(resolve(root, "registry/theme.generated.json"), "utf8")
) as {
  seed: string
  variant: string
  light: Record<string, string>
  dark: Record<string, string>
}

const REGISTRY_BASE = "https://slzx1.github.io/slzx1-ui/r"
const dep = (name: string) => `${REGISTRY_BASE}/${name}.json`

const themeCssVars = {
  theme: {
    "--radius": "8px",
    "--radius-sm": "4px",
    "--radius-md": "6px",
    "--radius-lg": "8px",
    "--radius-xl": "12px",
    "--radius-control": "6px",
    "--radius-card": "8px",
    "--radius-overlay": "12px",
    "--ease-standard": "cubic-bezier(0.2, 0, 0, 1)",
    "--ease-emphasized-decelerate": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "--ease-emphasized-accelerate": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "--duration-fast": "150ms",
    "--duration-base": "250ms",
    "--duration-slow": "400ms",
  },
  light: generatedTheme.light,
  dark: generatedTheme.dark,
}

const uiItem = (
  name: string,
  title: string,
  description: string,
  opts: {
    dependencies?: string[]
    registryDependencies?: string[]
  } = {}
) => ({
  name,
  type: "registry:ui",
  title,
  description,
  dependencies: opts.dependencies ?? [],
  registryDependencies: opts.registryDependencies ?? [],
  files: [{ path: `components/ui/${name}.tsx`, type: "registry:ui" }],
})

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "slzx1-ui",
  homepage: "https://slzx1.github.io/slzx1-ui",
  items: [
    {
      name: "theme",
      type: "registry:theme",
      title: "Dynamic Theme & View Transition",
      description: `HCT dynamic seed-color palette (${generatedTheme.seed}, ${generatedTheme.variant}) mapped to shadcn semantic tokens, plus SeedThemeProvider, SeedColorPicker, and origin-aware View Transition ThemeToggle.`,
      dependencies: ["@material/material-color-utilities", "lucide-react", "motion", "next-themes"],
      registryDependencies: [dep("button"), dep("input"), dep("label"), dep("popover"), dep("select"), dep("tooltip"), dep("kbd"), dep("motion")],
      cssVars: themeCssVars,
      files: [
        { path: "lib/m3-theme.ts", type: "registry:lib" },
        { path: "lib/theme-transition.ts", type: "registry:lib" },
        { path: "components/theme/seed-theme-provider.tsx", type: "registry:component" },
        { path: "components/theme/seed-color-picker.tsx", type: "registry:component" },
        { path: "components/theme/theme-toggle.tsx", type: "registry:component" },
      ],
    },
    {
      name: "motion",
      type: "registry:component",
      title: "Motion Primitives",
      description: "M3-aligned motion presets (lib/motion.ts), MotionProvider (prefers-reduced-motion), Presence, Collapse, AnimatedList, NumberTicker, SharedPillGroup, SharedAxisSwitch, FadeThroughSwitch.",
      dependencies: ["motion"],
      files: [
        { path: "lib/motion.ts", type: "registry:lib" },
        { path: "components/motion/motion-provider.tsx", type: "registry:component" },
        { path: "components/motion/presence.tsx", type: "registry:component" },
        { path: "components/motion/collapse.tsx", type: "registry:component" },
        { path: "components/motion/animated-list.tsx", type: "registry:component" },
        { path: "components/motion/number-ticker.tsx", type: "registry:component" },
        { path: "components/motion/shared-layout.tsx", type: "registry:component" },
      ],
    },
    {
      name: "providers",
      type: "registry:component",
      title: "Root Providers",
      description: "Complete app root provider stack: next-themes, SeedThemeProvider, MotionProvider, TooltipProvider, and Sonner Toaster.",
      dependencies: ["next-themes"],
      registryDependencies: [dep("theme"), dep("motion"), dep("tooltip"), dep("sonner")],
      files: [
        { path: "components/theme-provider.tsx", type: "registry:component" },
        { path: "components/providers.tsx", type: "registry:component" },
      ],
    },
    uiItem("spinner", "Spinner", "Accessible loading spinner icon.", {
      dependencies: ["lucide-react"],
    }),
    uiItem("button", "Button", "Soft 36px button with M3 tonal, destructive-soft, and built-in loading prop.", {
      dependencies: ["class-variance-authority", "radix-ui"],
      registryDependencies: [dep("spinner")],
    }),
    uiItem("badge", "Badge", "Pill badge with harmonized M3 status variants (success, warning, info, destructive, tonal).", {
      dependencies: ["class-variance-authority", "radix-ui"],
    }),
    uiItem("card", "Card", "Tonal card (default / tonal / outlined) with 8px radius and 20px padding.", {
      dependencies: ["class-variance-authority"],
    }),
    uiItem("input", "Input", "36px form input with subtle tonal surface fill and focus/invalid states."),
    uiItem("textarea", "Textarea", "Auto-sizing textarea matching Input tokens."),
    uiItem("label", "Label", "Accessible form label.", {
      dependencies: ["radix-ui"],
    }),
    uiItem("separator", "Separator", "Hairline horizontal/vertical divider.", {
      dependencies: ["radix-ui"],
    }),
    uiItem("checkbox", "Checkbox", "Accessible Radix checkbox with 4px radius and generous hit area.", {
      dependencies: ["radix-ui", "lucide-react"],
    }),
    uiItem("switch", "Switch", "Pill toggle switch on the 4px grid with raised thumb.", {
      dependencies: ["radix-ui"],
    }),
    uiItem("select", "Select", "36px Radix select with popper positioning and overlay styling.", {
      dependencies: ["radix-ui", "lucide-react"],
    }),
    uiItem("dialog", "Dialog", "Modal dialog with 12px overlay radius, scrim blur, and tonal footer.", {
      dependencies: ["radix-ui", "lucide-react"],
      registryDependencies: [dep("button")],
    }),
    uiItem("sheet", "Sheet", "Slide-over drawer with rounded inner edge and tonal footer.", {
      dependencies: ["radix-ui", "lucide-react"],
      registryDependencies: [dep("button")],
    }),
    uiItem("dropdown-menu", "Dropdown Menu", "Action menu with keyboard navigation, shortcuts, and destructive items.", {
      dependencies: ["radix-ui", "lucide-react"],
    }),
    uiItem("popover", "Popover", "Anchored floating panel with 12px overlay radius and soft shadow.", {
      dependencies: ["radix-ui"],
    }),
    uiItem("tooltip", "Tooltip", "M3 inverse-surface tooltip with 300ms default delay.", {
      dependencies: ["radix-ui"],
    }),
    uiItem("tabs", "Tabs", "Tonal segmented tabs and line navigation tabs.", {
      dependencies: ["class-variance-authority", "radix-ui"],
    }),
    uiItem("sonner", "Sonner Toast", "Toast notifications with harmonized status icons and undo action styling.", {
      dependencies: ["sonner", "next-themes", "lucide-react"],
    }),
    uiItem("skeleton", "Skeleton", "Tonal loading placeholder."),
    uiItem("empty", "Empty State", "Dashed tonal empty state with primary-container icon badge.", {
      dependencies: ["class-variance-authority"],
    }),
    uiItem("kbd", "Kbd", "Keyboard shortcut keycap compatible with inverse-surface tooltips."),
    uiItem("field", "Field", "Composable form field layout with label, description, and alert error.", {
      dependencies: ["class-variance-authority"],
      registryDependencies: [dep("label"), dep("separator")],
    }),
  ],
}

writeFileSync(resolve(root, "registry.json"), JSON.stringify(registry, null, 2) + "\n")
console.log(`✔ registry.json written (${registry.items.length} items)`)
