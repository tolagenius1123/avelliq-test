"use client"

import { Ellipsis } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { notifyComingSoon } from "@/lib/coming-soon"

import type { AdminUser } from "../types"

interface UserActionsMenuProps {
  user: AdminUser
  onViewDetails: (user: AdminUser) => void
}

export function UserActionsMenu({ user, onViewDetails }: UserActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${user.name}`}
            className="text-ink-strong"
          />
        }
      >
        <Ellipsis aria-hidden="true" className="size-6" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={() => onViewDetails(user)}>View details</DropdownMenuItem>
        <DropdownMenuItem onClick={notifyComingSoon}>Edit user</DropdownMenuItem>
        <DropdownMenuItem variant="destructive" onClick={notifyComingSoon}>
          {user.status === "suspended" ? "Reactivate user" : "Suspend user"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
