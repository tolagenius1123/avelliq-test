import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import type { UserStatus, UserType } from "../types"

const BADGE_CLASS = "h-auto rounded-[20px] px-3 py-0.75 text-sm leading-[1.2] font-normal"

const TYPE_STYLE: Record<UserType, { label: string; className: string }> = {
  client: { label: "Client", className: "bg-cream text-success" },
  professional: {
    label: "Professional",
    className: "bg-violet-soft text-violet",
  },
}

const STATUS_STYLE: Record<UserStatus, { label: string; className: string }> = {
  active: { label: "Active", className: "bg-mint text-success" },
  pending: {
    label: "Pending",
    className: "bg-background text-muted-foreground",
  },
  suspended: { label: "Suspended", className: "bg-error-soft text-error" },
}

export const userTypeLabel = (type: UserType) => TYPE_STYLE[type].label

export function UserTypeBadge({ type }: { type: UserType }) {
  return (
    <Badge className={cn(BADGE_CLASS, TYPE_STYLE[type].className)}>{TYPE_STYLE[type].label}</Badge>
  )
}

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return (
    <Badge className={cn(BADGE_CLASS, STATUS_STYLE[status].className)}>
      {STATUS_STYLE[status].label}
    </Badge>
  )
}
