"use client"

import {
  BriefcaseBusiness,
  CalendarDays,
  CreditCard,
  Star,
  UserPlus,
  type LucideIcon,
} from "lucide-react"
import { useMemo } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import {
  StatusPill,
  type StatusTone,
} from "@/features/professional-dashboard/components/status-pill"
import { useNow } from "@/hooks/use-now"
import { formatTimeAgo } from "@/lib/date"

import { createMockAdminActivity } from "../data/mock-overview"
import type { ActivityKind } from "../types"

const ACTIVITY_COUNT = 5

const ACTIVITY_META: Record<ActivityKind, { icon: LucideIcon; status: string; tone: StatusTone }> =
  {
    booking: { icon: CalendarDays, status: "Confirmed", tone: "positive" },
    payment: { icon: CreditCard, status: "Received", tone: "positive" },
    registration: { icon: UserPlus, status: "Verified", tone: "positive" },
    review: { icon: Star, status: "Published", tone: "positive" },
    application: { icon: BriefcaseBusiness, status: "In review", tone: "muted" },
  }

export function AdminRecentActivity() {
  const now = useNow()
  const activity = useMemo(
    () =>
      now
        ? createMockAdminActivity(now).map((item) => ({
            ...item,
            timeAgo: formatTimeAgo(item.at, now),
          }))
        : null,
    [now]
  )

  return (
    <DashboardCard className="gap-4">
      <CardHeading title="Recent Activity" />
      <ol className="flex flex-col px-(--card-spacing)">
        {activity
          ? activity.map(({ id, kind, message, highlight, at, timeAgo }) => {
              const { icon: Icon, status, tone } = ACTIVITY_META[kind]
              return (
                <li key={id} className="flex items-center gap-4 py-1.25">
                  <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-leaf-mist text-primary">
                    <Icon aria-hidden="true" strokeWidth={1.5} className="size-6" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-2 border-b-[0.5px] border-black/10 py-2.75 @2xl/page:flex-row @2xl/page:items-center @2xl/page:justify-between">
                    <p className="text-sm text-ink">
                      {message}
                      {highlight && <span className="font-medium"> {highlight}</span>}
                    </p>
                    <div className="flex shrink-0 items-center justify-between gap-6 @2xl/page:gap-12">
                      <time dateTime={at.toISOString()} className="text-xs text-ink-faint">
                        {timeAgo}
                      </time>
                      <StatusPill label={status} tone={tone} className="h-7.5 text-xs" />
                    </div>
                  </div>
                </li>
              )
            })
          : Array.from({ length: ACTIVITY_COUNT }, (_, index) => (
              <li key={index} className="py-1.25">
                <Skeleton className="h-13 rounded-full" />
              </li>
            ))}
      </ol>
    </DashboardCard>
  )
}
