import { Calendar, CircleCheck, CreditCard, Star, type LucideIcon } from "lucide-react"

import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatCompactCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

import type { MetricChange, Report } from "../lib/build-report"
import { formatCount, formatPercent, formatRating } from "../lib/format"

function ChangeBadge({ value, unit }: { value: number; unit: MetricChange["unit"] }) {
  const amount = `${Math.abs(value).toFixed(1)}${unit}`
  const isFlat = Number(value.toFixed(1)) === 0
  const isUp = value > 0

  return (
    <span
      className={cn(
        "rounded-full px-2 py-1 text-sm leading-[1.3] whitespace-nowrap",
        isFlat && "bg-background text-muted-foreground",
        !isFlat && (isUp ? "bg-mint text-success" : "bg-error-soft text-error")
      )}
    >
      {!isFlat && (
        <>
          <span aria-hidden="true">{isUp ? "↑" : "↓"} </span>
          <span className="sr-only">{isUp ? "up " : "down "}</span>
        </>
      )}
      {amount}
      <span className="sr-only"> against the prior period</span>
    </span>
  )
}

interface Metric extends MetricChange {
  icon: LucideIcon
  label: string
  display: string
}

export function ReportMetrics({ report }: { report: Report }) {
  const { totalBookings, grossValue, completionRate, averageRating } = report
  const metrics: Metric[] = [
    {
      icon: Calendar,
      label: "Total bookings",
      display: formatCount(totalBookings.value),
      value: totalBookings.change,
      unit: "%",
    },
    {
      icon: CreditCard,
      label: "Gross booking value",
      display: formatCompactCurrency(grossValue.value),
      value: grossValue.change,
      unit: "%",
    },
    {
      icon: CircleCheck,
      label: "Completion rate",
      display: completionRate.value === null ? "No bookings" : formatPercent(completionRate.value),
      value: completionRate.change,
      unit: " pp",
    },
    {
      icon: Star,
      label: "Average rating",
      display: averageRating.value === null ? "No ratings" : formatRating(averageRating.value),
      value: averageRating.change,
      unit: " pts",
    },
  ]

  return (
    <section aria-label="Period at a glance">
      <ul className="grid grid-cols-1 gap-3 @md/page:grid-cols-2 @xl/page:gap-4 @5xl/page:grid-cols-4">
        {metrics.map(({ icon: Icon, label, display, value, unit }) => (
          <li key={label}>
            <DashboardCard className="h-full gap-2 rounded-[10px] border-0 px-4 py-3.5">
              <dl className="flex flex-col gap-2">
                <dt className="flex items-center gap-2 text-sm leading-[1.3] text-ink-strong">
                  <span className="flex size-7.5 shrink-0 items-center justify-center rounded-[6px] bg-primary/7 text-primary">
                    <Icon aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
                  </span>
                  {label}
                </dt>
                <dd className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-heading text-2xl leading-[1.2] font-medium text-primary">
                    {display}
                  </span>
                  {value !== null && <ChangeBadge value={value} unit={unit} />}
                </dd>
              </dl>
            </DashboardCard>
          </li>
        ))}
      </ul>
    </section>
  )
}
