import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatTimeAgo } from "@/lib/date"
import { cn } from "@/lib/utils"

import type { Activity, ActivityKind } from "../types"
import { CardHeading } from "./card-heading"

const MARKER_CLASS: Record<ActivityKind, string> = {
  request: "border-support",
  confirmed: "border-success",
  message: "border-stroke-muted",
}

interface RecentActivityCardProps {
  activity: Activity[]
  now: Date
}

export function RecentActivityCard({ activity, now }: RecentActivityCardProps) {
  return (
    <DashboardCard className="gap-4 rounded-[16px]">
      <CardHeading title="Recent Activity" />
      <ol className="flex flex-col px-(--card-spacing)">
        {activity.map(({ id, kind, title, at }, index) => (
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
                MARKER_CLASS[kind]
              )}
            />
            <div className="flex flex-col gap-1 text-sm">
              <p className="text-ink-strong">{title}</p>
              <p className="text-muted-foreground">{formatTimeAgo(at, now)}</p>
            </div>
          </li>
        ))}
      </ol>
    </DashboardCard>
  )
}
