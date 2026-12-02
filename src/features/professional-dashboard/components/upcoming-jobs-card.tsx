import { Calendar, Clock } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { BookingDateTile } from "@/features/bookings/components/booking-date-tile"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatMonthDayYear, formatTimeRange, formatWeekdayDate, isSameDay } from "@/lib/date"
import { cn } from "@/lib/utils"

import { jobDetailsHref } from "../lib/routes"
import type { Job } from "../types"
import { CardHeading, ViewAllLink } from "./card-heading"

const SHOWN_JOBS = 3

const describeDay = (date: Date, today: Date) =>
  isSameDay(date, today) ? `Today, ${formatMonthDayYear(date)}` : formatWeekdayDate(date)

interface UpcomingJobsCardProps {
  jobs: Job[]
  today: Date
  className?: string
}

export function UpcomingJobsCard({ jobs, today, className }: UpcomingJobsCardProps) {
  const shown = jobs.slice(0, SHOWN_JOBS)

  return (
    <DashboardCard className={cn("gap-2 rounded-[16px]", className)}>
      <CardHeading
        title="My Bookings"
        action={<ViewAllLink href={ROUTES.professionalBookings} subject="My bookings" />}
      />
      {shown.length === 0 ? (
        <p className="px-(--card-spacing) py-6 text-sm text-muted-foreground">
          No upcoming bookings. New requests will show up here.
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-stroke/50 px-(--card-spacing)">
          {shown.map((job) => (
            <li key={job.id} className="flex flex-wrap items-center gap-4 py-4">
              <BookingDateTile date={job.start} />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm text-muted-foreground">
                <h3 className="text-lg leading-[1.2] text-ink-strong">
                  {job.service} · {job.serviceDetail}
                </h3>
                <p className="flex items-center gap-1.5">
                  <Calendar aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0" />
                  {describeDay(job.start, today)}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0" />
                  {formatTimeRange(job.start, job.end)}
                </p>
              </div>
              <Link
                href={jobDetailsHref(job.id)}
                aria-label={`View details for booking ${job.id}`}
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "h-8 w-full rounded-[6px] px-3 font-normal @md/page:w-auto"
                )}
              >
                View details
              </Link>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  )
}
