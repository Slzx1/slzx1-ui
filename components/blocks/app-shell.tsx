"use client"

import * as React from "react"
import {
  MenuIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  SearchIcon,
} from "lucide-react"

import { SeedColorPicker } from "@/components/theme/seed-color-picker"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export interface ShellNavItem {
  id: string
  label: string
  icon: React.ReactNode
  badge?: string | number
}

export interface AppShellProps {
  brand: React.ReactNode
  navItems: ShellNavItem[]
  activeId: string
  onSelect: (id: string) => void
  /** Title shown in the top bar for the active view. */
  title: string
  /** Optional footer slot inside the sidebar (e.g. back to showcase / user info). */
  sidebarFooter?: React.ReactNode
  /** Optional click handler for the ⌘K search trigger in the top bar. */
  onOpenCommand?: () => void
  /** Optional extra right-aligned actions in the top bar. */
  headerActions?: React.ReactNode
  children: React.ReactNode
}

function SidebarNav({
  navItems,
  activeId,
  collapsed,
  onSelect,
}: {
  navItems: ShellNavItem[]
  activeId: string
  collapsed: boolean
  onSelect: (id: string) => void
}) {
  return (
    <nav aria-label="主导航" className="flex flex-1 flex-col gap-1 p-2.5">
      {navItems.map((item) => {
        const active = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={active ? "page" : undefined}
            title={collapsed ? item.label : undefined}
            className={cn(
              "flex h-9 items-center gap-2.5 rounded-control border px-2.5 text-sm font-medium transition-[color,background-color,border-color,box-shadow] duration-fast ease-standard outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
              collapsed && "justify-center px-0",
              active
                ? "border-border bg-tactile-surface text-foreground shadow-raised"
                : "border-transparent text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              "[&_svg]:size-4 [&_svg]:shrink-0"
            )}
          >
            {item.icon}
            {!collapsed && (
              <>
                <span className="flex-1 truncate text-left">{item.label}</span>
                {item.badge !== undefined && (
                  <Badge variant="secondary" className="font-mono tabular-nums">
                    {item.badge}
                  </Badge>
                )}
              </>
            )}
          </button>
        )
      })}
    </nav>
  )
}

/**
 * Tactile 2.5D application shell: collapsible desktop sidebar, mobile Sheet
 * drawer, sticky header with single canonical ⌘K trigger + theme controls.
 */
export function AppShell({
  brand,
  navItems,
  activeId,
  onSelect,
  title,
  sidebarFooter,
  onOpenCommand,
  headerActions,
  children,
}: AppShellProps) {
  const [collapsed, setCollapsed] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-base ease-standard md:flex",
          collapsed ? "w-16" : "w-60"
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b border-sidebar-border px-3",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          {!collapsed && <div className="min-w-0 truncate">{brand}</div>}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "展开侧边栏" : "收起侧边栏"}
          >
            {collapsed ? <PanelLeftOpenIcon /> : <PanelLeftCloseIcon />}
          </Button>
        </div>

        <SidebarNav
          navItems={navItems}
          activeId={activeId}
          collapsed={collapsed}
          onSelect={onSelect}
        />

        {sidebarFooter && !collapsed && (
          <div className="border-t border-sidebar-border p-3">
            {sidebarFooter}
          </div>
        )}
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2.5">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="md:hidden"
                  aria-label="打开导航菜单"
                >
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 gap-0 p-0">
                <SheetHeader className="border-b border-border px-4 py-3.5">
                  <SheetTitle>{brand}</SheetTitle>
                </SheetHeader>
                <SidebarNav
                  navItems={navItems}
                  activeId={activeId}
                  collapsed={false}
                  onSelect={(id) => {
                    onSelect(id)
                    setMobileOpen(false)
                  }}
                />
                {sidebarFooter && (
                  <div className="mt-auto border-t border-border p-3">
                    {sidebarFooter}
                  </div>
                )}
              </SheetContent>
            </Sheet>

            <h1 className="font-heading text-sm font-semibold tracking-tight sm:text-base">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="hidden h-8 items-center gap-2.5 rounded-control border border-input bg-surface-container-low px-2.5 text-xs text-muted-foreground shadow-well transition-colors duration-fast hover:border-outline hover:text-foreground sm:inline-flex"
              >
                <SearchIcon className="size-3.5" />
                <span>命令</span>
                <KbdGroup>
                  <Kbd>⌘</Kbd>
                  <Kbd>K</Kbd>
                </KbdGroup>
              </button>
            )}
            {headerActions}
            <SeedColorPicker />
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  )
}
