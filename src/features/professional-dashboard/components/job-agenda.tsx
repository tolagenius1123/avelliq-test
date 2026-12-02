import { BookingStatusBadge } from "@/features/bookings/components/booking-status-badge"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { cn } from "@/lib/utils"

import type { Job } from "../types"

interface JobAgendaProps {
  jobs: Job[]
  selectedJobId?: string
  onSelectJob: (job: Job) => void
  className?: string
}

export function JobAgenda({ jobs, selectedJobId, onSelectJob, className }: JobAgendaProps) {
  return (
    <section
      aria-labelledby="job-agenda-title"
      className={cn("flex min-h-0 flex-col gap-3 rounded-[16px] bg-white p-4", className)}
    >
      <h2
        id="job-agenda-title"
        className="font-heading text-xl leading-[1.2] font-medium text-primary"
      >
        Bookings
      </h2>
      {jobs.length === 0 ? (
        <p className="text-sm text-muted-foreground">No upcoming bookings yet.</p>
      ) : (
        <ul className="-mx-2 flex min-h-0 flex-col gap-1 overflow-y-auto">
          {jobs.map((job) => {
            const isSelected = job.id === selectedJobId

            return (
              <li key={job.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectJob(job)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-[12px] p-2 text-left outline-none hover:bg-linen focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected && "bg-linen"
                  )}
                >
                  <ProfessionalPortrait
                    professional={job.client}
                    sizes="48px"
                    className="size-12 shrink-0 rounded-full text-base"
                  />
                  <span className="flex min-w-0 flex-col items-start gap-1">
                    <span className="truncate font-heading text-lg leading-[1.2] text-ink-strong">
                      {job.client.name}
                    </span>
                    <span className="truncate text-sm text-muted-foreground">
                      {job.service} · {job.serviceDetail}
                    </span>
                    <BookingStatusBadge status={job.status} compact />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
