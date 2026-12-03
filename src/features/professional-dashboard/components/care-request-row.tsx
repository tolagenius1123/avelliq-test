import { Button } from "@/components/ui/button"
import { DIVIDED_CELL_CLASS } from "@/features/bookings/components/booking-row"
import { TIME_ZONE } from "@/features/bookings/lib/time-zone"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { formatCurrency } from "@/lib/currency"
import { formatHours, formatTimeRange, formatWeekdayDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import { formatDistance, getEstimatedTotal } from "../lib/care-request-status"
import type { CareRequest } from "../types"
import { CareRequestStatusPill } from "./care-request-status-pill"

interface CareRequestRowProps {
  request: CareRequest
  onViewDetails: () => void
}

export function CareRequestRow({ request, onViewDetails }: CareRequestRowProps) {
  const { client, service, serviceDetail, start, end, hours, hourlyRate, distanceMiles, city } =
    request

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 rounded-[12px] bg-white p-4 text-sm leading-[1.3] @5xl/page:grid-cols-[minmax(0,1fr)_224px_120px_130px_auto] @5xl/page:gap-x-0 @5xl/page:px-5 @5xl/page:py-3">
      <div className="col-span-2 flex min-w-0 items-center gap-3 @5xl/page:col-span-1">
        <ProfessionalPortrait
          professional={client}
          sizes="56px"
          className="size-12 shrink-0 rounded-full text-base @md/page:size-14"
        />
        <div className="flex min-w-0 flex-col gap-1.5 text-muted-foreground">
          <h3 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {client.name}
          </h3>
          <p className="truncate">
            {service} · {serviceDetail}
          </p>
          <p>{formatDistance(distanceMiles)}</p>
        </div>
      </div>

      <div className={cn("col-span-2 @md/page:col-span-1", DIVIDED_CELL_CLASS)}>
        <div className="flex flex-col gap-1.5">
          <p className="text-base leading-[1.4] text-ink-strong">{formatTimeRange(start, end)}</p>
          <p className="text-muted-foreground">
            {formatWeekdayDate(start)} · {formatHours(hours)} · {TIME_ZONE.abbreviation} | {city}
          </p>
        </div>
      </div>

      <div className={DIVIDED_CELL_CLASS}>
        <div className="flex flex-col gap-0.5">
          <p className="text-base leading-[1.4] text-ink-strong">
            {formatCurrency(hourlyRate)}/hr
          </p>
          <p className="text-xs text-muted-foreground">
            Est. {formatCurrency(getEstimatedTotal(request))}
          </p>
        </div>
      </div>

      <div className={cn("justify-self-end @md/page:justify-self-start", DIVIDED_CELL_CLASS)}>
        <CareRequestStatusPill status={request.status} />
      </div>

      <Button
        variant="outline-primary"
        onClick={onViewDetails}
        aria-label={`View request details from ${client.name}`}
        className="col-span-2 h-11 rounded-full px-6 font-normal @md/page:col-span-1 @5xl/page:h-10"
      >
        View details
      </Button>
    </article>
  )
}
