import { Bell } from "lucide-react"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BellButtonProps extends Omit<ComponentProps<typeof Button>, "children"> {
  unread: number
}

export function BellButton({ unread, className, ...props }: BellButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
      className={cn("relative size-9.5 rounded-full bg-linen text-ink-strong", className)}
      {...props}
    >
      <Bell aria-hidden="true" className="size-4.5" />
      {unread > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 size-2 rounded-full bg-destructive"
        />
      )}
    </Button>
  )
}
