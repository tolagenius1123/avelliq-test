import { Calendar, Clock, MapPin, type LucideIcon } from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { BookingStatusBadge } from "@/features/bookings/components/booking-status-badge"
import { getLocalTimeZone } from "@/features/bookings/lib/time-zone"
import { formatHours, formatTimeRange, formatWeekdayDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import { describeJobAmount } from "../lib/job-status"
import type { Job } from "../types"

function DetailLine({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <li className="flex gap-2.5">
      <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-5 shrink-0" />
      <span>{children}</span>
    </li>
  )
}

export function JobDetailsPanel({ job, className }: { job?: Job; className?: string }) {
  return (
    <section
      aria-labelledby="job-details-title"
      aria-live="polite"
      className={cn("flex flex-col gap-4 rounded-[16px] bg-white p-5", className)}
    >
      <h2
        id="job-details-title"
        className="font-heading text-2xl leading-[1.2] font-medium text-primary"
      >
        Details
      </h2>
      {job ? (
        <>
          <div className="flex items-center gap-4">
            <BookingStatusBadge status={job.status} compact />
            <Separator orientation="vertical" className="h-7 self-center!" />
            <p className="text-sm text-muted-foreground">{job.id}</p>
          </div>
          <p className="text-lg leading-[1.3] text-ink-strong">
            {job.service} · {job.serviceDetail}
          </p>
          <ul className="flex flex-col gap-3 text-sm leading-[1.4] text-ink-body">
            <DetailLine icon={Calendar}>{formatWeekdayDate(job.start)}</DetailLine>
            <DetailLine icon={Clock}>
              {`${formatTimeRange(job.start, job.end)} · ${getLocalTimeZone(job.start).abbreviation} · ${formatHours(job.hours)}`}
            </DetailLine>
            <DetailLine icon={MapPin}>{`${job.address} · ${job.city}`}</DetailLine>
          </ul>
          {job.notes && (
            <p className="text-sm leading-[1.4] text-ink-body">
              {job.client.name}: {job.notes}
            </p>
          )}
          <p className="font-heading text-2xl leading-[1.2] text-primary">
            {describeJobAmount(job)}
          </p>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">Select a booking to see its details.</p>
      )}
    </section>
  )
}
