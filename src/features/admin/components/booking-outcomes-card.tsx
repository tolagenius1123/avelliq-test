import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import { cn } from "@/lib/utils"

import { countBookings, type Report } from "../lib/build-report"
import { BOOKING_STATUS_LABELS } from "../lib/filter-records"
import { formatCount, formatPercent } from "../lib/format"
import type { AdminBookingStatus } from "../types"

const OUTCOME_CLASS: Record<AdminBookingStatus, string> = {
  completed: "bg-primary",
  upcoming: "bg-warning",
  "in-progress": "bg-info",
  cancelled: "bg-error",
}

export function BookingOutcomesCard({ report }: { report: Report }) {
  const visibleOutcomes = report.outcomes.filter(({ count }) => count > 0)

  return (
    <DashboardCard className="gap-3.5 border-0">
      <CardHeading title="Booking outcomes" />
      <div className="flex flex-col gap-3.5 px-(--card-spacing)">
        <p className="text-sm leading-[1.3] text-muted-foreground">
          Share of {countBookings(report.totalBookings.value)}
        </p>
        <p className="flex items-baseline gap-2.5">
          <span className="font-heading text-[32px] leading-[1.2] font-medium text-primary">
            {formatPercent(report.completionRate.value ?? 0)}
          </span>
          <span className="text-sm text-muted-foreground">completed</span>
        </p>
        <div aria-hidden="true" className="flex h-3 gap-0.75 rounded-full bg-background">
          {visibleOutcomes.map(({ status, share }) => (
            <span
              key={status}
              className={cn("first:rounded-l-full last:rounded-r-full", OUTCOME_CLASS[status])}
              style={{ flexGrow: share, flexBasis: 0 }}
            />
          ))}
        </div>
        <ul className="flex flex-col gap-3.5 text-sm leading-[1.3]">
          {report.outcomes.map(({ status, count, share }) => (
            <li key={status} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={cn("size-2.25 rounded-[2px]", OUTCOME_CLASS[status])}
              />
              <span className="min-w-0 flex-1 text-ink-strong">
                {BOOKING_STATUS_LABELS[status]}
              </span>
              <span className="text-ink-strong tabular-nums">{formatCount(count)}</span>
              <span className="w-14 text-right text-muted-foreground tabular-nums">
                {formatPercent(share)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </DashboardCard>
  )
}
