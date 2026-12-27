---
name: slzx1-ui-review
description: Audit and review React / Next.js UI code or live pages against the slzx1-ui design philosophy (4-step visual expression loop, anti-redundancy, no explanatory crutch copy), Tactile 2.5D depth grammar, 8 UX theories, and automated token lint. Use when reviewing UI changes, PRs, pages, or screenshots.
---

# slzx1-ui Review Skill

Review React / Next.js interfaces systematically—combining automated static scanning, visual inspection, and the slzx1-ui design philosophy—to produce a concrete, severity-graded report.

## 1. Review Workflow (Run in Order)

### Step 1 — Automated Static Audit
Run the bundled audit script first to catch objective token and accessibility violations:
```bash
npx tsx scripts/audit.ts [target-dir]
```
*(Or `npm run audit` inside a `slzx1-ui`-configured project; use the bundled `scripts/audit.ts` in this skill directory if the target project does not include it yet.)*

### Step 2 — Philosophy & Anti-Pattern Audit (Highest Priority)
Evaluate the page/diff against the core thesis: **前端设计的目的，是用视觉向用户表达信息**.

1. **Four-Step Expression Loop**:
   - **视觉理解**: Can a user instantly tell what is editable (`Z -1` recessed `shadow-well`), what is clickable (`Z +2` raised cap), what is active, and what belongs together *without reading helper prose*?
   - **用户操作**: Do primary/outline controls give immediate tactile feedback (`< 100ms`, press depression, visible `focus-visible`), adequate hit targets (`h-9` / 36px or expanded hit area), and clean keyboard navigation?
   - **动效过渡**: Do transitions clarify spatial origin and causality (origin-aware popovers/theme switch, directional `SharedAxis`, interruptible springs)? Are high-frequency keyboard actions kept instant (zero lag)?
   - **结果呈现**: Does every action close the loop with proportional feedback (Undo Toast for reversible, `ConfirmDialog` for irreversible, inline `FieldError` / retry card on failure)?
2. **Anti-Pattern ① — 用解释、补充性文字代替视觉表达（为设计找补）**:
   - Flag explanatory subtitles under cards/sections that only restate what the control already implies, or helper paragraphs compensating for weak hierarchy/affordance.
3. **Anti-Pattern ② — 不明确目的，用多个冗余方式实现同一个功能**:
   - Flag duplicate entry points in the same viewport/scope (e.g., two theme switchers, redundant filter bar + dropdown for the exact same field, competing navigation controls).

### Step 3 — Tactile 2.5D & Reference Checklist
Cross-check against [references/overrides.md](references/overrides.md) and [references/principles.md](references/principles.md):
- **Surface & Color**: Clean neutral canvas (no washed-out pastel cast unless explicitly chosen); semantic tokens only; harmonized status colors; dark mode contrast verified (AA ≥ 4.5:1 on buttons/text).
- **Depth Grammar**: `Input`/`Textarea`/`TabsList` track recessed (`shadow-well`); `Card` raised (`shadow-card`); `Button`/`SelectTrigger` raised (`shadow-primary`/`shadow-raised`) and depressible; `Badge` crisp 6px bordered (`rounded-control`), not pastel M3 pills.
- **Hierarchy & Spacing (Gestalt / Refactoring UI)**: Proximity (`gap-2` vs `gap-6`) preferred over excessive `<Separator />` lines; no nested-card-inside-card-inside-card; concentric radii (`outer = inner + padding`).
- **Hick's Law & Action Safety**: At most **1 Primary button** per local toolbar/card/footer; Dialog/Sheet Cancel on left, Confirm on right; destructive confirm vs undoable toast properly distinguished.
- **Mandatory 3 Async States**: Loading (`Skeleton` / `Button loading`), Empty (`Empty` with one clear CTA), Error (short reason + Retry).
- **Reduced Motion**: `<MotionProvider>` mounted; CSS `@media (prefers-reduced-motion: reduce)` preserves fades and removes motion.

### Step 4 — Visual & Interactive Verification (When Live URL Available)
Inspect both **Light** and **Dark** modes (and mobile viewport ~390px when responsive):
- Verify zero console / React hydration errors.
- Check for orphaned Chinese characters / awkward wraps on headings and buttons.
- Trigger at least one theme switch (verify View Transition sweeps cleanly past all corners), one overlay (`Dialog`/`Sheet`), and one error/empty state.

## 2. Output Format (Severity-Graded Report)

Present findings concisely grouped by severity. Skip praising things that already pass; list only actionable issues with exact `file:line` and concrete fixes:

- **P0 · Blocker** — Broken functionality, hydration/console errors, inaccessible contrast/keyboard trap, destructive action without protection, broken transition/layout clip.
- **P1 · Design Violation** — Violates Core Philosophy (explanatory crutch copy, redundant duplicate entry points), breaks Tactile 2.5D depth grammar, hardcoded colors/arbitrary px values, missing Loading/Empty/Error state, multiple Primary buttons in one bar.
- **P2 · Polish** — Optical alignment, concentric radius tweak, redundant divider line that spacing can replace, minor copy tightening.

End with a 1-line verdict: **Pass**, **Pass with P2 polish**, or **Fix P0/P1 before merge**.
