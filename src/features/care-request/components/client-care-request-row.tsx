import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DIVIDED_CELL_CLASS } from "@/features/bookings/components/booking-row"
import { formatWeekdayDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import { describeCareRequest } from "../lib/format"
import type { ClientCareRequest } from "../types"
import { CareRequestStatePill } from "./care-request-state-pill"

interface ClientCareRequestRowProps {
  request: ClientCareRequest
  onViewDetails: () => void
}

const pluralize = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`

export function ClientCareRequestRow({ request, onViewDetails }: ClientCareRequestRowProps) {
  const { service, location, startDate, applicantCount, newApplicantCount, status } = request
  const { hours, timeOfDay } = describeCareRequest(request)

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 rounded-[12px] bg-white p-4 text-sm leading-[1.3] @5xl/page:grid-cols-[minmax(0,1fr)_224px_150px_110px_auto] @5xl/page:gap-x-0 @5xl/page:px-5 @5xl/page:py-3">
      <div className="col-span-2 flex min-w-0 flex-col gap-1.5 text-muted-foreground @5xl/page:col-span-1">
        <h3 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
          {service}
        </h3>
        <p className="truncate">{location}</p>
      </div>

      <div className={cn("col-span-2 @md/page:col-span-1", DIVIDED_CELL_CLASS)}>
        <div className="flex flex-col gap-1.5">
          <p className="text-base leading-[1.4] text-ink-strong">
            Starts {formatWeekdayDate(startDate)}
          </p>
          <p className="text-muted-foreground">
            {hours} · {timeOfDay}
          </p>
        </div>
      </div>

      <div className={DIVIDED_CELL_CLASS}>
        <div className="flex items-center gap-2">
          <p className="text-base leading-[1.4] text-ink-strong">
            {pluralize(applicantCount, "applicant")}
          </p>
          {status === "open" && newApplicantCount > 0 && (
            <Badge className="h-6 bg-mint px-2.5 text-xs font-normal text-success">
              {newApplicantCount} new
            </Badge>
          )}
        </div>
      </div>

      <div className={cn("justify-self-end @md/page:justify-self-start", DIVIDED_CELL_CLASS)}>
        <CareRequestStatePill status={status} />
      </div>

      <Button
        variant="outline-primary"
        onClick={onViewDetails}
        aria-label={`View your ${service.toLowerCase()} request`}
        className="col-span-2 h-11 rounded-full px-6 font-normal @md/page:col-span-1 @5xl/page:h-10"
      >
        View details
      </Button>
    </article>
  )
}
