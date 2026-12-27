---
name: slzx1-ui-build
description: Build React / Next.js UI using the slzx1-ui design system (M3 dynamic seed-color theming, Radix/shadcn custom registry @slzx1, and Motion primitives). Use whenever creating or modifying pages, components, forms, dialogs, or interactive animations in a project using slzx1-ui.
---

# slzx1-ui Build Skill

Build soft, friendly, high-clarity React / Next.js interfaces using the `@slzx1` shadcn registry, M3 dynamic color tokens, and M3-aligned Motion primitives.

## 1. Authority & Precedence

When rules conflict, follow this order (highest first):

1. **Personal overrides** — [references/overrides.md](references/overrides.md)
2. **`@slzx1` registry code** — installed source in `components/ui/`, `components/motion/`, `components/theme/`, `lib/`
3. **Visual direction** — Soft & friendly (generous spacing, tonal surface elevation, floating-only soft shadows)
4. **Taxonomy & copy** — Shopify Polaris (Foundations → Components → Patterns; concise, action-oriented labels)
5. **Motion & color math** — Material Design 3 (dynamic HCT color roles; Container Transform / Shared Axis / Fade Through)

## 2. Non-Negotiable Rules (MUST / MUST NOT)

- **MUST** use semantic color tokens (`bg-card`, `bg-surface-container`, `text-muted-foreground`, `bg-primary-container`, `bg-success-container`, etc.). **NEVER** hardcode hex/rgb/hsl/oklch values or Tailwind palette colors (`bg-blue-500`, `text-gray-600`) in UI code.
- **MUST** use semantic radii: `rounded-control` (6px, controls/items), `rounded-card` (8px, cards/groups), `rounded-overlay` (12px, popovers/dialogs/toasts), `rounded-full` (badges/switches/avatars). **NEVER** write arbitrary radii (`rounded-[7px]`).
- **MUST** use the 4px spacing grid and default control height `h-9` (36px). **NEVER** write arbitrary spacing/sizes (`p-[13px]`, `h-[34px]`).
- **MUST** separate cards by tonal surface (`Card` `default` / `tonal` / `outlined`), **NOT** drop shadows. Reserve `shadow-raised` / `shadow-overlay` / `shadow-modal` strictly for active indicators and floating layers.
- **MUST** limit each toolbar, card, or dialog footer to **at most 1 `default` (Primary) button**. Put primary/confirm actions on the **right** in `DialogFooter` and `SheetFooter`.
- **MUST** protect destructive actions: irreversible → `Dialog` confirmation with `variant="destructive"`; reversible → execute immediately + `sonner` toast with an `Undo` action.
- **MUST** implement all three states for every async view: **Loading** (`Skeleton` or `Button loading`), **Empty** (`Empty` with one clear CTA), and **Error** (human explanation + Retry).
- **MUST** import motion tokens from `@/lib/motion` (`duration`, `ease`, `springs`, `fades`, `presence`) or use `@/components/motion/*`. **NEVER** invent ad-hoc durations/easings or omit `<MotionProvider>` (which enforces `prefers-reduced-motion`).
- **MUST** use plain CSS transitions (`transition-colors duration-fast ease-standard`) for simple hover/focus/press states—do not wrap static buttons in `motion.button`.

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
```

### Changing the Brand / Seed Color

- **Build-time (default)**: edit `theme.config.json` (or run `npm run theme -- --seed "#0F766E" --variant tonal-spot`) to regenerate `app/theme.css`.
- **Runtime (optional)**: wrap root with `<SeedThemeProvider>` (included in `@slzx1/providers`) and mount `<SeedColorPicker />`.

## 4. Component & Pattern Decision Table

| Need | Use | Do NOT use |
|---|---|---|
| Primary CTA (max 1 per area) | `<Button variant="default">` | Multiple solid primaries side-by-side |
| Emphasized secondary CTA | `<Button variant="tonal">` | Primary button |
| Async form submit | `<Button loading={isPending}>` | Separate spinner next to button |
| Status indicator | `<Badge variant="success \| warning \| info \| destructive \| tonal">` | Hardcoded colored pills |
| Confirm irreversible / blocking decision | `<Dialog>` | `window.confirm` or `Sheet` |
| Inspect / edit item detail without losing list context | `<Sheet side="right">` | Full-page route or cramped `Dialog` |
| Compact filter, color picker, or mini form anchored to trigger | `<Popover>` | `Dialog` |
| List of actions triggered by a button | `<DropdownMenu>` | `Select` |
| Pick one value for a form field | `<Select>` | `DropdownMenu` |
| Short label or shortcut hint on hover/focus | `<Tooltip>` + `<Kbd>` | `Popover` (or putting rich actions in Tooltip) |
| Transient feedback / undoable action | `toast.*` (`sonner`) | Blocking `Dialog` |
| Local view switch | `<Tabs>` (`default` tonal) or `<SharedPillGroup>` | `line` tabs inside small cards |
| Page-level sub-navigation | `<TabsList variant="line">` | Tonal segmented box |
| Conditional mount/unmount animation | `<Presence preset="scale \| slide-up \| fade">` | Unanimated pop-in or hand-rolled keyframes |
| Expanding / collapsing section | `<Collapse open={...}>` | Spring with bounce (causes layout jitter) |
| Dynamic list insert / remove / reorder | `<AnimatedList>` + `<AnimatedListItem>` | Manual height transitions |
| Stepper / wizard / sibling view slide | `<SharedAxisSwitch activeKey={...} direction={1 \| -1}>` | Instant jump without spatial cue |
| KPI / count change | `<NumberTicker value={...} />` | Unformatted number jump |

## 5. Build Workflow

1. **Check existing setup**: confirm `app/globals.css`, `app/theme.css`, and `<Providers>` (with `<MotionProvider>` + `<Toaster />` + `<TooltipProvider>`) are wired. If missing, install `@slzx1/theme` and `@slzx1/providers`.
2. **Pick components from the decision table**: install missing `@slzx1/*` items rather than rebuilding primitives from scratch.
3. **Compose with tonal hierarchy**: page sits on `bg-background` (`surface-container-low` in light), primary cards use `<Card>` (`bg-card`), recessed helper zones use `bg-surface-container-low` or `<Card variant="tonal">`.
4. **Wire all states**: add `Field` + `aria-invalid` + `FieldError` for forms; add `Skeleton`, `Empty`, and error+retry states for data views; verify keyboard focus (`Tab`, `Enter`, `Esc`).
5. **Quick self-check**: grep changed files for arbitrary Tailwind brackets (`-[` with px/hex), raw hex colors, or raw `duration-100/200/300`, and verify both light and dark modes before finishing.
