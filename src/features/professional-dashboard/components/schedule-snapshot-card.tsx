"use client"

import { useRouter } from "next/navigation"

import { Calendar } from "@/components/ui/calendar"
import { ROUTES } from "@/config/site"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { cn } from "@/lib/utils"

import type { BlockedTime, Job } from "../types"
import { CardHeading, ViewAllLink } from "./card-heading"

const DOT_CLASS =
  "relative after:absolute after:bottom-0.5 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full"

/** Tailwind needs both colour classes written out in full, so each marker lists them together. */
const MARKERS = {
  booking: {
    label: "Booking",
    dotClass: "bg-primary/40",
    dayClass: "after:bg-primary/40",
  },
  pending: {
    label: "Pending",
    dotClass: "bg-warning",
    dayClass: "after:bg-warning",
  },
  unavailable: {
    label: "Unavailable",
    dotClass: "bg-support",
    dayClass: "after:bg-support",
  },
}

interface ScheduleSnapshotCardProps {
  today: Date
  jobs: Job[]
  blockedTimes: BlockedTime[]
  className?: string
}

export function ScheduleSnapshotCard({
  today,
  jobs,
  blockedTimes,
  className,
}: ScheduleSnapshotCardProps) {
  const router = useRouter()
  const daysWith = (status: Job["status"][]) =>
    jobs.filter((job) => status.includes(job.status)).map(({ start }) => start)

  return (
    <DashboardCard className={cn("gap-3 rounded-[16px]", className)}>
      <CardHeading
        title="Calendar"
        action={
          <ViewAllLink
            href={ROUTES.professionalCalendar}
            subject="Calendar"
            label="View Full Calendar"
          />
        }
      />
      <div className="px-(--card-spacing)">
        <Calendar
          mode="single"
          selected={today}
          onDayClick={() => router.push(ROUTES.professionalCalendar)}
          modifiers={{
            booking: daysWith(["confirmed", "in-progress"]),
            pending: daysWith(["pending"]),
            unavailable: blockedTimes.map(({ start }) => start),
          }}
          modifiersClassNames={{
            booking: cn(DOT_CLASS, MARKERS.booking.dayClass),
            pending: cn(DOT_CLASS, MARKERS.pending.dayClass),
            unavailable: cn(DOT_CLASS, MARKERS.unavailable.dayClass),
          }}
          className="w-full bg-transparent p-0 [--cell-size:--spacing(10)]"
          classNames={{
            root: "w-full",
            week: "mt-1 flex w-full",
            weekday: "flex-1 text-sm font-normal text-muted-foreground",
          }}
        />
        <ul
          aria-label="Calendar legend"
          className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-body"
        >
          {Object.values(MARKERS).map(({ label, dotClass }) => (
            <li key={label} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={cn("size-2 rounded-full", dotClass)} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </DashboardCard>
  )
}
