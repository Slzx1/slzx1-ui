/**
 * slzx1-ui static design-system auditor.
 *
 * Scans TSX/CSS files for violations of slzx1-ui hard rules:
 *   1. no-arbitrary-px          (error)   e.g. p-[13px], rounded-[7px], h-[34px]
 *   2. no-raw-palette           (error)   e.g. bg-blue-500, text-gray-600
 *   3. no-hex-in-tsx            (error)   e.g. bg-[#fff], color: "#123456"
 *   4. no-adhoc-duration        (warn)    e.g. duration-100, duration-200, duration-300
 *   5. no-blocking-native-dialog (error)  e.g. window.confirm(, window.alert(
 *   6. reduced-motion-wired     (error)   MotionConfig reducedMotion="user" & CSS media query
 *
 * Opt out an intentional single line with `audit-ignore`.
 *
 * Usage:
 *   npm run audit
 *   npx tsx scripts/audit.ts path/to/dir
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { extname, join, relative, resolve } from "node:path"

type Severity = "error" | "warn"

interface Finding {
  severity: Severity
  rule: string
  file: string
  line: number
  snippet: string
  hint: string
}

const ARBITRARY_PX_RE =
  /\b(?:p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|w|h|min-w|min-h|max-w|max-h|size|text|rounded(?:-[trblse]{1,2})?)-\[\d+(?:\.\d+)?(?:px|rem|em)\]/g

const RAW_PALETTE_RE =
  /\b(?:bg|text|border|ring|fill|stroke|from|via|to)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}(?:\/\d+)?\b/g

const HEX_CLASS_OR_STYLE_RE =
  /(?:bg|text|border|ring|fill|stroke)-\[#[0-9a-fA-F]{3,8}\]|(?:color|background|backgroundColor|borderColor)\s*:\s*["']#[0-9a-fA-F]{3,8}["']/g

const ADHOC_DURATION_RE = /\bduration-(?:75|100|150|200|300|500|700|1000)\b/g

const NATIVE_DIALOG_RE = /\bwindow\.(?:confirm|alert|prompt)\s*\(/g

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  "out",
  ".git",
  "public",
  "registry",
])

function walk(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue
    const full = join(dir, entry)
    const st = statSync(full)
    if (st.isDirectory()) {
      walk(full, out)
    } else if ([".tsx", ".ts", ".css"].includes(extname(full))) {
      out.push(full)
    }
  }
  return out
}

function scanFile(file: string, root: string, findings: Finding[]) {
  const rel = relative(root, file)
  if (!rel.endsWith(".tsx")) return

  const lines = readFileSync(file, "utf8").split("\n")
  lines.forEach((raw, idx) => {
    if (raw.includes("audit-ignore")) return
    const lineNo = idx + 1

    for (const m of raw.matchAll(ARBITRARY_PX_RE)) {
      findings.push({
        severity: "error",
        rule: "no-arbitrary-px",
        file: rel,
        line: lineNo,
        snippet: m[0],
        hint: "Use 4px grid utilities or semantic tokens (rounded-control/card/overlay).",
      })
    }

    for (const m of raw.matchAll(RAW_PALETTE_RE)) {
      findings.push({
        severity: "error",
        rule: "no-raw-palette",
        file: rel,
        line: lineNo,
        snippet: m[0],
        hint: "Use semantic color tokens (bg-card, text-muted-foreground, bg-primary, bg-success-container…).",
      })
    }

    for (const m of raw.matchAll(HEX_CLASS_OR_STYLE_RE)) {
      findings.push({
        severity: "error",
        rule: "no-hex-in-tsx",
        file: rel,
        line: lineNo,
        snippet: m[0],
        hint: "Replace hardcoded hex with a semantic CSS token.",
      })
    }

    for (const m of raw.matchAll(ADHOC_DURATION_RE)) {
      findings.push({
        severity: "warn",
        rule: "no-adhoc-duration",
        file: rel,
        line: lineNo,
        snippet: m[0],
        hint: "Use duration-fast (150ms), duration-base (250ms), or duration-slow (400ms).",
      })
    }

    for (const m of raw.matchAll(NATIVE_DIALOG_RE)) {
      findings.push({
        severity: "error",
        rule: "no-blocking-native-dialog",
        file: rel,
        line: lineNo,
        snippet: m[0],
        hint: "Use <ConfirmDialog> or sonner toast instead of blocking browser dialogs.",
      })
    }
  })
}

function checkReducedMotion(files: string[], root: string, findings: Finding[]) {
  let usesMotion = false
  let hasMotionConfig = false
  let hasCssReduced = false

  for (const f of files) {
    const text = readFileSync(f, "utf8")
    if (f.endsWith(".tsx") || f.endsWith(".ts")) {
      if (text.includes('from "motion/react"') || text.includes("from 'motion/react'")) {
        usesMotion = true
      }
      if (/reducedMotion\s*=\s*["']user["']/.test(text)) {
        hasMotionConfig = true
      }
    }
    if (f.endsWith(".css") && text.includes("prefers-reduced-motion")) {
      hasCssReduced = true
    }
  }

  if (usesMotion && !hasMotionConfig) {
    findings.push({
      severity: "error",
      rule: "reduced-motion-wired",
      file: relative(root, root) || ".",
      line: 1,
      snippet: 'MotionConfig reducedMotion="user" missing',
      hint: "Mount <MotionProvider> at the app root so Motion animations honor OS reduced-motion.",
    })
  }

  if (files.some((f) => f.endsWith(".css")) && !hasCssReduced) {
    findings.push({
      severity: "warn",
      rule: "reduced-motion-wired",
      file: "app/globals.css",
      line: 1,
      snippet: "@media (prefers-reduced-motion: reduce) missing",
      hint: "Add a reduced-motion media query in globals.css to drop CSS enter/exit transforms.",
    })
  }
}

const args = process.argv.slice(2)
const root = process.cwd()
const targets =
  args.length > 0
    ? args.map((a) => resolve(root, a))
    : [resolve(root, "app"), resolve(root, "components")].filter(existsSync)

const files = targets.flatMap((t) => (statSync(t).isDirectory() ? walk(t) : [t]))
const findings: Finding[] = []

for (const file of files) {
  scanFile(file, root, findings)
}
checkReducedMotion(files, root, findings)

const errors = findings.filter((f) => f.severity === "error")
const warns = findings.filter((f) => f.severity === "warn")

if (findings.length === 0) {
  console.log(`✔ slzx1-ui audit passed (${files.length} files scanned, 0 issues)`)
  process.exit(0)
}

for (const f of findings) {
  const tag = f.severity === "error" ? "ERR " : "WARN"
  console.log(`${tag} [${f.rule}] ${f.file}:${f.line}  ${f.snippet}\n     → ${f.hint}`)
}

console.log(
  `\nAudit finished: ${errors.length} error(s), ${warns.length} warning(s) across ${files.length} files.`
)
process.exit(errors.length > 0 ? 1 : 0)
