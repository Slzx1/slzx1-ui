"use client"

import * as React from "react"
import { Command } from "cmdk"
import { SearchIcon } from "lucide-react"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"

export interface CommandAction {
  id: string
  label: string
  keywords?: string[]
  icon?: React.ReactNode
  shortcut?: string
  onSelect: () => void
}

export interface CommandGroupItem {
  heading: string
  items: CommandAction[]
}

export interface CommandMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  groups: CommandGroupItem[]
  placeholder?: string
  emptyLabel?: string
}

/**
 * ⌘K command palette.
 * Follows Emil Kowalski's rule: zero transition lag on keyboard arrow selection
 * so high-frequency navigation feels instantaneous.
 */
export function CommandMenu({
  open,
  onOpenChange,
  groups,
  placeholder = "输入命令或搜索…",
  emptyLabel = "没有匹配的操作",
}: CommandMenuProps) {
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-lg gap-0 overflow-hidden p-0"
      >
        <DialogTitle className="sr-only">命令面板</DialogTitle>
        <Command className="flex flex-col bg-popover text-popover-foreground">
          <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <Command.Input
              placeholder={placeholder}
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <Kbd>Esc</Kbd>
          </div>

          <Command.List className="max-h-72 overflow-y-auto p-1.5">
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              {emptyLabel}
            </Command.Empty>

            {groups.map((group) => (
              <Command.Group
                key={group.heading}
                heading={group.heading}
                className="mb-1.5 last:mb-0 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {group.items.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={`${item.label} ${item.keywords?.join(" ") ?? ""}`}
                    onSelect={() => {
                      onOpenChange(false)
                      item.onSelect()
                    }}
                    className={cn(
                      "flex cursor-default items-center gap-2.5 rounded-control px-2.5 py-2 text-sm outline-none select-none",
                      "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
                      "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-[selected=true]:[&_svg]:text-foreground"
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
