"use client"

import { Ellipsis } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface RowAction {
  label: string
  onSelect: () => void
  destructive?: boolean
}

export function RowActionsMenu({ subject, actions }: { subject: string; actions: RowAction[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${subject}`}
            className="text-ink-strong"
          />
        }
      >
        <Ellipsis aria-hidden="true" className="size-6" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        {actions.map(({ label, onSelect, destructive }) => (
          <DropdownMenuItem
            key={label}
            variant={destructive ? "destructive" : "default"}
            onClick={onSelect}
          >
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
