"use client"

import { BadgeCheck, Star } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import { ROUTES } from "@/config/site"
import { getCategoryLabel } from "@/features/professionals/data/categories"
import { formatRating, formatReviewCount } from "@/features/professionals/lib/format"
import { useRatingSummary } from "@/features/reviews/hooks/use-received-reviews"
import { cn, getInitials } from "@/lib/utils"

import { useMyListing } from "../hooks/use-my-listing"

export function ProfileSummaryCard() {
  const { displayName } = useAuthenticatedUser()
  const { data: listing } = useMyListing()
  const { data: ratings } = useRatingSummary()
  const role =
    listing &&
    (listing.roleTitle ||
      (listing.serviceCategory ? getCategoryLabel(listing.serviceCategory) : "Care professional"))
  const isVerified = listing?.isVerified ?? false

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
            {ratings?.average ? (
              <>
                <span className="font-semibold text-ink-strong">
                  {formatRating(ratings.average)}
                </span>
                <span className="text-xs">({formatReviewCount(ratings.total)})</span>
              </>
            ) : (
              <span className="text-xs">{ratings ? "No reviews yet" : "–"}</span>
            )}
          </dd>
        </dl>
      </div>
      <Link
        href={ROUTES.professionalProfile}
        className={cn(buttonVariants({ size: "pill" }), "h-10 font-normal")}
      >
        View Profile
      </Link>
    </DashboardCard>
  )
}
