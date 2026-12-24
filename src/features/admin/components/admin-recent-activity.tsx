"use client"

import {
  BriefcaseBusiness,
  CalendarDays,
  CreditCard,
  Star,
  UserPlus,
  type LucideIcon,
} from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import { StatusPill } from "@/features/professional-dashboard/components/status-pill"
import { useNow } from "@/hooks/use-now"
import { formatTimeAgo } from "@/lib/date"

import { useAdminActivity } from "../hooks/use-admin-queries"
import { describeActivity } from "../lib/describe-activity"
import type { AdminActivity } from "../types"
import { OverviewLoadError } from "./overview-load-error"

const SKELETON_ROWS = 5

const ACTIVITY_ICONS: Record<AdminActivity["kind"], LucideIcon> = {
  booking: CalendarDays,
  payment: CreditCard,
  registration: UserPlus,
  review: Star,
  application: BriefcaseBusiness,
}

function ActivityItem({ activity, now }: { activity: AdminActivity; now: Date }) {
  const { kind, at } = activity
  const { message, highlight, status, tone } = describeActivity(activity)
  const Icon = ACTIVITY_ICONS[kind]

  return (
    <li className="flex items-center gap-4 py-1.25">
      <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-leaf-mist text-primary">
        <Icon aria-hidden="true" strokeWidth={1.5} className="size-6" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2 border-b-[0.5px] border-black/10 py-2.75 @2xl/page:flex-row @2xl/page:items-center @2xl/page:justify-between">
        <p className="min-w-0 text-sm wrap-break-word text-ink">
          {message}
          {highlight && <span className="font-medium"> {highlight}</span>}
        </p>
        <div className="flex shrink-0 items-center justify-between gap-6 @2xl/page:gap-12">
          <time dateTime={at.toISOString()} className="text-xs text-ink-faint">
            {formatTimeAgo(at, now)}
          </time>
          <StatusPill label={status} tone={tone} className="h-7.5 text-xs" />
        </div>
      </div>
    </li>
  )
}

export function AdminRecentActivity() {
  const now = useNow()
  const { data: activity, isError, refetch } = useAdminActivity()

  return (
    <DashboardCard className="gap-4">
      <CardHeading title="Recent Activity" />
      {isError && !activity ? (
        <OverviewLoadError subject="recent activity" onRetry={() => void refetch()} />
      ) : activity?.length === 0 ? (
        <p className="px-(--card-spacing) text-sm text-muted-foreground">
          Nothing has happened yet.
        </p>
      ) : (
        <ol className="flex flex-col px-(--card-spacing)">
          {activity && now
            ? activity.map((item) => <ActivityItem key={item.id} activity={item} now={now} />)
            : Array.from({ length: SKELETON_ROWS }, (_, index) => (
                <li key={index} className="py-1.25">
                  <Skeleton className="h-13 rounded-full" />
                </li>
              ))}
        </ol>
      )}
    </DashboardCard>
  )
}
