"use client"

import { BadgeCheck, Star } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import { notifyComingSoon } from "@/lib/coming-soon"
import { getInitials } from "@/lib/utils"

import { PROFESSIONAL_PROFILE } from "../data/mock-dashboard"

export function ProfileSummaryCard() {
  const { displayName } = useAuthenticatedUser()
  const { role, rating, reviewCount, isVerified } = PROFESSIONAL_PROFILE

  return (
    <DashboardCard className="gap-5 rounded-[16px] px-5 py-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-xl leading-[1.2] font-medium text-primary">
          Your Profile
        </h2>
        {isVerified && (
          <Badge className="h-6 gap-1 bg-mint px-2 text-[11px] font-normal text-primary">
            Verified
            <BadgeCheck aria-hidden="true" className="size-3.5 fill-success text-white" />
          </Badge>
        )}
      </div>
      <div className="flex items-center gap-4">
        <Avatar className="size-18">
          <AvatarFallback className="bg-leaf font-heading text-xl text-primary">
            {getInitials(displayName)}
          </AvatarFallback>
        </Avatar>
        <dl className="flex min-w-0 flex-col gap-1.5 text-sm">
          <dt className="sr-only">Name</dt>
          <dd className="truncate text-base font-medium text-ink-strong">{displayName}</dd>
          <dt className="sr-only">Role</dt>
          <dd className="text-muted-foreground">{role}</dd>
          <dt className="sr-only">Rating</dt>
          <dd className="flex items-center gap-1 text-muted-foreground">
            <Star aria-hidden="true" className="size-3.5 fill-star text-star" />
            <span className="font-semibold text-ink-strong">{rating}</span>
            <span className="text-xs">({reviewCount} reviews)</span>
          </dd>
        </dl>
      </div>
      <Button size="pill" className="h-10 font-normal" onClick={notifyComingSoon}>
        View Profile
      </Button>
    </DashboardCard>
  )
}
