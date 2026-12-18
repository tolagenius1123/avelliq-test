import { Button } from "@/components/ui/button"
import { DIVIDED_CELL_CLASS } from "@/features/bookings/components/booking-row"
import { describeCareRequest } from "@/features/care-request/lib/format"
import type { ProfessionalCareRequest } from "@/features/care-request/types"
import { formatWeekdayDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import { CareRequestPill } from "./care-request-pill"

interface CareRequestRowProps {
  request: ProfessionalCareRequest
  onViewDetails: () => void
}

export function CareRequestRow({ request, onViewDetails }: CareRequestRowProps) {
  const { client, service, location, startDate } = request
  const { hours, children, timeOfDay } = describeCareRequest(request)

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 rounded-[12px] bg-white p-4 text-sm leading-[1.3] @5xl/page:grid-cols-[minmax(0,1fr)_240px_110px_auto] @5xl/page:gap-x-0 @5xl/page:px-5 @5xl/page:py-3">
      <div className="col-span-2 flex min-w-0 items-center gap-3 @5xl/page:col-span-1">
        <ClientInitial name={client.firstName} />
        <div className="flex min-w-0 flex-col gap-1.5 text-muted-foreground">
          <h3 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {client.firstName}
          </h3>
          <p className="truncate">
            {service} · {children}
          </p>
          <p className="truncate">{location}</p>
        </div>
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

      <div className={cn("justify-self-end @md/page:justify-self-start", DIVIDED_CELL_CLASS)}>
        <CareRequestPill request={request} />
      </div>

      <Button
        variant="outline-primary"
        onClick={onViewDetails}
        aria-label={`View care request from ${client.firstName}`}
        className="col-span-2 h-11 rounded-full px-6 font-normal @md/page:col-span-1 @5xl/page:h-10"
      >
        View details
      </Button>
    </article>
  )
}

export function ClientInitial({ name, className }: { name: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-full bg-leaf font-heading text-base text-primary @md/page:size-14",
        className
      )}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  )
}
