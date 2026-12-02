import { CalendarDays, CircleCheck, CircleX, Loader, type LucideIcon } from "lucide-react"

import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { cn } from "@/lib/utils"

import { matchesJobTab, type JobTab } from "../lib/filter-jobs"
import type { Job } from "../types"

const METRICS: {
  tab: JobTab
  label: string
  icon: LucideIcon
  className: string
  iconClassName: string
}[] = [
  {
    tab: "upcoming",
    label: "Upcoming bookings",
    icon: CalendarDays,
    className: "bg-linen text-ink-strong",
    iconClassName: "bg-primary/7 text-primary",
  },
  {
    tab: "in-progress",
    label: "In progress",
    icon: Loader,
    className: "border-warning/30 bg-warning/8 text-warning",
    iconClassName: "bg-warning/15 text-warning",
  },
  {
    tab: "completed",
    label: "Completed",
    icon: CircleCheck,
    className: "border-sky-700/20 bg-sky-50 text-sky-800",
    iconClassName: "bg-sky-700/10 text-sky-700",
  },
  {
    tab: "cancelled",
    label: "Cancelled",
    icon: CircleX,
    className: "border-error/25 bg-error/7 text-support",
    iconClassName: "bg-error/12 text-error",
  },
]

export function JobMetrics({ jobs }: { jobs: Job[] }) {
  return (
    <section aria-label="Bookings summary">
      <ul className="grid grid-cols-2 gap-3 @xl:gap-4 @4xl:grid-cols-4 @4xl:gap-5">
        {METRICS.map(({ tab, label, icon: Icon, className, iconClassName }) => (
          <li key={tab}>
            <DashboardCard className={cn("h-full rounded-[8px] p-4 @xl:p-5", className)}>
              <dl className="flex flex-col items-start gap-3 @xl:flex-row @xl:gap-4">
                <span
                  className={cn(
                    "flex size-7.5 shrink-0 items-center justify-center rounded-[6px]",
                    iconClassName
                  )}
                >
                  <Icon aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
                </span>
                <div className="flex flex-col gap-1">
                  <dt className="leading-5 font-medium">{label}</dt>
                  <dd className="font-heading text-2xl leading-[1.33] font-medium">
                    {String(jobs.filter((job) => matchesJobTab(job, tab)).length).padStart(2, "0")}
                  </dd>
                </div>
              </dl>
            </DashboardCard>
          </li>
        ))}
      </ul>
    </section>
  )
}
