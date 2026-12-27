"use client"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  /** Destructive by default; switch to "default" for non-destructive confirms. */
  intent?: "destructive" | "default"
  onConfirm: () => void | Promise<void>
}

/**
 * Irreversible action confirmation modal.
 * Follows slzx1-ui rules: Cancel on left, Confirm on right, built-in loading state.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "确认",
  cancelLabel = "取消",
  intent = "destructive",
  onConfirm,
}: ConfirmDialogProps) {
  const [pending, setPending] = React.useState(false)

  async function handleConfirm() {
    try {
      setPending(true)
      await onConfirm()
      onOpenChange(false)
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={pending}>
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button
            variant={intent === "destructive" ? "destructive" : "default"}
            loading={pending}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Reversible action helper: executes immediately and provides a one-click Undo toast.
 */
export function runUndoable({
  message,
  description,
  undoLabel = "撤销",
  onCommit,
  onUndo,
}: {
  message: string
  description?: string
  undoLabel?: string
  onCommit: () => void
  onUndo: () => void
}) {
  onCommit()
  toast(message, {
    description,
    action: {
      label: undoLabel,
      onClick: () => {
        onUndo()
        toast.success("已撤销")
      },
    },
  })
}
