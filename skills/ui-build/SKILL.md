---
name: slzx1-ui-build
description: Build React / Next.js UI using the slzx1-ui design system (refined tactile 2.5D depth grammar, HCT dynamic seed-color engine, Radix/shadcn custom registry @slzx1, and M3-classified Motion primitives). Use whenever creating or modifying pages, components, forms, dialogs, or interactive animations in a project using slzx1-ui.
---

# slzx1-ui Build Skill

Build crisp, refined **tactile 2.5D** React / Next.js interfaces using the `@slzx1` shadcn registry, HCT dynamic seed-color tokens, and M3-classified Motion primitives.

## 0. Core Design Philosophy (Highest Principle)

> **前端设计的目的，是用视觉向用户表达信息。**

Every screen and interaction must serve the **four-step expression loop**:

1. **用户视觉理解** — Communicate affordance, hierarchy, and state directly through **depth (Z-axis), light, contrast, and grouping** before the user reads a word:
   - Recessed (`Z -1`, `shadow-well`) = *type or slide here* (`Input`, `Textarea`, `TabsList` track, `Switch` track).
   - Raised (`Z +1 / +2`, top specular rim + `shadow-card` / `shadow-raised` / `shadow-primary`) = *this is a distinct card or clickable cap* (`Card`, `Button`, `SelectTrigger`, active `TabsTrigger`).
   - Floating (`Z +3`, `shadow-overlay` / `shadow-modal`) = *temporary layer above the workflow* (`Popover`, `DropdownMenu`, `Dialog`, `Sheet`).
2. **用户操作** — Immediate physical response on pointer/keyboard interaction (`translate-y-px` + `shadow-pressed` depression on buttons, crisp focus ring).
3. **动效、过渡展现变化辅助用户理解操作** — Motion explains causality and spatial relationships (interruptible spring physics for position/size/layout; M3 Shared Axis / Container Transform / Fade Through). Never animate purely for decoration.
4. **结果呈现** — Clear, unmistakable outcome feedback (state flip, updated `NumberTicker`, inline error, or `sonner` toast with Undo).

### Two Forbidden Anti-Patterns (表达误区 — MUST Reject)

1. **禁止用解释、补充性文字代替视觉表达（为设计找补）**
   - Do NOT add helper paragraphs, explanatory subtitles under every card heading, or "click here to..." hints to compensate for weak visual affordance.
   - If a user cannot tell what is clickable, editable, active, or grouped without reading explanation copy, **fix the visual depth, contrast, or layout** instead of adding text.
2. **禁止不明确表达目的，用多个冗余方式实现同一个功能**
   - Keep **one clear, canonical control per user intent** in the same viewport/scope (e.g., do not put a theme switcher in the header AND duplicate theme chips in the hero; do not offer three redundant ways to filter or navigate the same view).

## 1. Authority & Precedence

When rules conflict, follow this order (highest first):

1. **Core Philosophy** (Section 0 above) & **Personal Overrides** — [references/overrides.md](references/overrides.md)
2. **Design Principles & Good/Bad Craft Manual** — [references/principles.md](references/principles.md) *(Don Norman, Gestalt, Tufte Data-Ink, Laws of UX, Rauno, Emil, Apple HIG, Refactoring UI — mapped directly onto our 4-step loop)*
3. **`@slzx1` registry code** — `components/ui/`, `components/motion/`, `components/theme/`, `lib/`
4. **Visual aesthetic** — Refined Tactile 2.5D (Apple / Craft / Clerk-style top-down light, crisp neutrals, subtle micro-gradients + contact shadows — **NOT** Material You's flat pastel look)
5. **Component taxonomy** — Shopify Polaris (Foundations → Components → Patterns; concise action labels)
6. **Color math & motion taxonomy** — Material Design 3 (borrow **only** HCT dynamic seed-color math and motion transition taxonomy, never Google's flat pastel appearance)

## 2. Non-Negotiable Rules (MUST / MUST NOT)

- **MUST** use semantic color tokens (`bg-card`, `bg-surface-container-low`, `text-muted-foreground`, `bg-tactile-primary`, `bg-success-container`, etc.). **NEVER** hardcode hex/rgb/hsl/oklch values or raw Tailwind palettes (`bg-blue-500`, `text-gray-600`).
- **MUST** preserve the 5-plane top-down light model (`shadow-well` for inputs/tracks, `shadow-card` for raised cards, `shadow-raised` / `shadow-primary` for clickable controls, `shadow-overlay` / `shadow-modal` for floating layers).
- **MUST** use semantic radii: `rounded-control` (6px), `rounded-card` (8px), `rounded-overlay` (12px), `rounded-full` (switches/avatars). **NEVER** write arbitrary radii (`rounded-[7px]`).
- **MUST** use the 4px spacing grid and default control height `h-9` (36px). **NEVER** write arbitrary spacing/sizes (`p-[13px]`, `h-[34px]`).
- **MUST** limit each toolbar, card, or dialog footer to **at most 1 `default` (Primary) button**. Place primary/confirm actions on the **right** in `DialogFooter` and `SheetFooter`.
- **MUST** protect destructive actions: irreversible → `Dialog` confirmation with `variant="destructive"`; reversible → execute immediately + `sonner` toast with an `Undo` action.
- **MUST** implement all three states for every async view: **Loading** (`Skeleton` or `Button loading`), **Empty** (`Empty` with one clear CTA), and **Error** (short reason + Retry).
- **MUST** import motion tokens from `@/lib/motion` (`duration`, `ease`, `springs`, `fades`, `presence`) or use `@/components/motion/*`, with `<MotionProvider>` mounted at root for `prefers-reduced-motion`.
- **MUST** use plain CSS transitions (`duration-fast ease-standard`) for simple hover/focus/press states—do not wrap static buttons in `motion.button`.

## 3. Installing from the `@slzx1` Registry

In any Next.js + Tailwind v4 project, register `@slzx1` in `components.json`:

```json
{
  "registries": {
    "@slzx1": "https://slzx1.github.io/slzx1-ui/r/{name}.json"
  }
}
```

Then install only what the task needs:

```bash
npx shadcn@latest add @slzx1/theme @slzx1/providers
npx shadcn@latest add @slzx1/button @slzx1/card @slzx1/input @slzx1/dialog
npx shadcn@latest add @slzx1/motion
# Ready-to-adapt full blocks:
npx shadcn@latest add @slzx1/app-shell @slzx1/data-table @slzx1/settings-form @slzx1/command-menu @slzx1/confirm-dialog
```

### Changing the Brand / Seed Color

- **Build-time (default)**: edit `theme.config.json` or run `npm run theme -- --seed "#0F766E" --variant crisp` to regenerate `app/theme.css`.
- **Runtime (optional)**: wrap root with `<SeedThemeProvider>` (in `@slzx1/providers`) and mount `<SeedColorPicker />` once in the header.

## 4. Component, Block & Pattern Decision Table

| Need | Use | Do NOT use |
|---|---|---|
| Full app layout (sidebar + sticky bar + mobile drawer) | `@slzx1/app-shell` (`<AppShell>`) | Hand-rolled ad-hoc sidebars |
| Searchable / sortable / paginated table with bulk actions | `@slzx1/data-table` (`<DataTable>`) | Raw `<table>` missing loading/empty/error states |
| Validated settings page with dirty-state save bar | `@slzx1/settings-form` (`<SettingsForm>`) | Unvalidated form with always-enabled save button |
| `⌘K` keyboard command palette | `@slzx1/command-menu` (`<CommandMenu>`) | Animated menu with sluggish arrow-key lag |
| Irreversible confirm / reversible undo action | `@slzx1/confirm-dialog` (`<ConfirmDialog>` / `runUndoable`) | `window.confirm` or unguarded delete |
| Primary CTA (max 1 per area) | `<Button variant="default">` (tactile gradient + primary shadow) | Multiple solid primaries side-by-side |
| Secondary clickable action | `<Button variant="outline">` (raised white/dark cap) | Flat borderless text button where affordance is unclear |
| Async form submit | `<Button loading={isPending}>` | Separate spinner beside button |
| Status tag | `<Badge variant="success \| warning \| info \| destructive \| outline">` (6px crisp bordered) | Pastel M3 capsules or hardcoded colors |
| Editable text slot | `<Input>` / `<Textarea>` (recessed `shadow-well`) | Raised button styling on text inputs |
| Click-to-pick form value | `<Select>` (raised `SelectTrigger`) | `DropdownMenu` |
| Triggered action list | `<DropdownMenu>` | `Select` |
| Confirm irreversible decision | `<Dialog>` | `window.confirm` or `Sheet` |
| Contextual detail editor | `<Sheet side="right">` | Full route or cramped `Dialog` |
| Anchored mini filter / picker | `<Popover>` | `Dialog` |
| Shortcut hint on hover/focus | `<Tooltip>` + `<Kbd>` | `Popover` or placing interactive buttons inside Tooltip |
| Transient / undoable result | `toast.*` (`sonner`) | Blocking `Dialog` |
| Local view switch | `<Tabs>` (recessed track + raised cap) or `<SharedPillGroup>` | `line` tabs inside small cards |
| Page-level sub-navigation | `<TabsList variant="line">` | Recessed segmented track |
| Conditional mount/unmount | `<Presence preset="scale \| slide-up \| fade">` | Unanimated pop-in |
| Expand / collapse disclosure | `<Collapse open={...}>` (zero-bounce spring) | Bouncy height spring |
| Dynamic list insert/remove/reorder | `<AnimatedList>` + `<AnimatedListItem>` | Manual height animations |
| Stepper / directional switch | `<SharedAxisSwitch activeKey={...} direction={1 \| -1}>` | Instant jump without spatial direction |
| Metric / count change | `<NumberTicker value={...} />` | Sudden unformatted text jump |

## 5. Build Workflow

1. **Clarify single intent per control**: before writing JSX, ensure each action has ONE clear entry point and no explanatory fluff is needed to explain how it works.
2. **Verify setup**: ensure `app/globals.css`, `app/theme.css`, and `<Providers>` are wired; install missing `@slzx1/*` items rather than rebuilding primitives.
3. **Compose with Z-axis depth**: canvas (`bg-background`) → raised cards (`<Card>`) → recessed wells (`Input`, `TabsList`, `Card variant="recessed"`) → tactile controls (`Button`, `SelectTrigger`) → floating overlays.
4. **Complete the 4-step loop**: visual affordance → tactile press/focus → spring transition → outcome feedback (including Loading, Empty, and Error states).
5. **Self-check**: delete any explanatory subtitle that only compensates for unclear UI, remove duplicate entry points, grep for arbitrary values (`-[` px/hex) or raw colors, and verify both light and dark modes.
