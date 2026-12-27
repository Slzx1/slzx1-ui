import { ComponentsSection } from "@/components/showcase/components-section"
import { FoundationsSection } from "@/components/showcase/foundations-section"
import { ShowcaseHeader, ShowcaseHero } from "@/components/showcase/hero-bar"
import { MotionSection } from "@/components/showcase/motion-section"
import { Separator } from "@/components/ui/separator"

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ShowcaseHeader />

      <main className="mx-auto max-w-5xl space-y-14 px-6 py-10">
        <ShowcaseHero />
        <FoundationsSection />
        <Separator />
        <ComponentsSection />
        <Separator />
        <MotionSection />
      </main>

      <footer className="border-t border-border bg-surface-container-low/50 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-muted-foreground sm:flex-row">
          <span>slzx1-ui · Foundations / Components / Motion</span>
          <span>按 D 键切换亮暗色 · 顶部可实时更换种子色</span>
        </div>
      </footer>
    </div>
  )
}
