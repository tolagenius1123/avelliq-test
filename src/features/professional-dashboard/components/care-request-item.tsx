import { Calendar, MapPin } from "lucide-react"

import { describeCareRequest } from "@/features/care-request/lib/format"
import type { ProfessionalCareRequest } from "@/features/care-request/types"
import { formatWeekdayDate } from "@/lib/date"

import { ClientInitial } from "./care-request-row"

export function CareRequestItem({ request }: { request: ProfessionalCareRequest }) {
  const { client, service, startDate, location } = request
  const { hours } = describeCareRequest(request)

  return (
    <article className="flex items-center gap-4">
      <ClientInitial name={client.firstName} className="text-lg @md/page:size-16" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm text-muted-foreground">
        <h3 className="text-lg leading-[1.2] text-ink-strong">{client.firstName}</h3>
        <p className="flex items-center gap-1.5">
          <Calendar aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0" />
          {service} | {hours}, from {formatWeekdayDate(startDate)}
        </p>
        <p className="flex items-center gap-1.5">
          <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0" />
          <span className="truncate">{location}</span>
        </p>
      </div>
    </article>
  )
}
