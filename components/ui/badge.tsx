import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5.5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-control border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-colors duration-fast ease-standard focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/35 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "border-primary-bottom/60 bg-tactile-primary text-primary-foreground shadow-raised",
        tonal:
          "border-primary/20 bg-primary-container text-primary-container-foreground",
        secondary:
          "border-border bg-secondary text-secondary-foreground",
        outline:
          "border-border bg-card text-foreground shadow-raised",
        ghost:
          "border-transparent hover:bg-accent hover:text-accent-foreground",
        success:
          "border-success/25 bg-success-container text-success-container-foreground",
        warning:
          "border-warning/25 bg-warning-container text-warning-container-foreground",
        info:
          "border-info/25 bg-info-container text-info-container-foreground",
        destructive:
          "border-destructive/25 bg-destructive-container text-destructive-container-foreground",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  }
)

function Badge({
  className,
  variant = "secondary",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
