"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import {
  useMarkNotificationRead,
  useNotifications,
} from "@/features/notifications/hooks/use-notifications"
import type { NotificationCategory } from "@/features/notifications/types"
import { useNow } from "@/hooks/use-now"
import { formatTimeAgo } from "@/lib/date"
import { cn } from "@/lib/utils"

import { CardHeading } from "./card-heading"

const ACTIVITY_COUNT = 3

const MARKER_CLASS: Record<NotificationCategory, string> = {
  BOOKING: "border-support",
  PAYMENT: "border-success",
  MESSAGE: "border-stroke-muted",
  ACCOUNT: "border-primary",
}

/** The latest notifications, so it matches the bell. */
export function RecentActivityCard() {
  const now = useNow()
  const { data, isError, refetch, isRefetching } = useNotifications()
  const { mutate: markRead } = useMarkNotificationRead()
  const activity = data?.items.slice(0, ACTIVITY_COUNT)

  let body: React.ReactNode
  if (activity && now) {
    body =
      activity.length === 0 ? (
        <p className="px-(--card-spacing) text-sm text-muted-foreground">
          New bookings, messages and reviews will appear here.
        </p>
      ) : (
        <ol className="flex flex-col px-(--card-spacing)">
          {activity.map(({ id, category, title, href, isRead, createdAt }, index) => (
            <li key={id} className="relative flex gap-4 pb-4 last:pb-0">
              {index < activity.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-4 bottom-0 left-1.5 w-px bg-stroke"
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  "relative mt-1 size-3.5 shrink-0 rounded-full border-3 bg-white",
                  MARKER_CLASS[category]
                )}
              />
              <div className="flex min-w-0 flex-col gap-1 text-sm">
                {href ? (
                  <Link
                    href={href}
                    onClick={() => !isRead && markRead(id)}
                    className="rounded-sm text-ink-strong outline-none after:absolute after:inset-0 hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {title}
                  </Link>
                ) : (
                  <p className="text-ink-strong">{title}</p>
                )}
                <time dateTime={createdAt.toISOString()} className="text-muted-foreground">
                  {formatTimeAgo(createdAt, now)}
                </time>
              </div>
            </li>
          ))}
        </ol>
      )
  } else if (isError) {
    body = (
      <div className="flex flex-col items-start gap-3 px-(--card-spacing) text-sm text-muted-foreground">
        <p>We couldn&apos;t load your recent activity.</p>
        <Button variant="outline" size="sm" disabled={isRefetching} onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    )
  } else {
    body = (
      <div className="px-(--card-spacing)">
        <Skeleton className="h-36 rounded-[12px]" />
      </div>
    )
  }

  return (
    <DashboardCard className="gap-4 rounded-[16px]">
      <CardHeading title="Recent Activity" />
      {body}
    </DashboardCard>
  )
}
