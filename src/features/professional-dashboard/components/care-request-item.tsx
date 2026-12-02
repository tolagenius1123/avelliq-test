import { Calendar, Clock } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { formatHours, formatTimeRange, formatWeekdayDate } from "@/lib/date"

import type { CareRequest } from "../types"

export function CareRequestItem({ request }: { request: CareRequest }) {
  const { client, service, start, end, hours, isNew } = request

  return (
    <article className="flex items-center gap-4">
      <ProfessionalPortrait
        professional={client}
        sizes="64px"
        className="size-14 shrink-0 rounded-full text-lg @md/page:size-16"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm text-muted-foreground">
        <h3 className="text-lg leading-[1.2] text-ink-strong">{client.name}</h3>
        <p className="flex items-center gap-1.5">
          <Calendar aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0" />
          {service} | {formatHours(hours)}, {formatWeekdayDate(start)}
        </p>
        <p className="flex items-center gap-1.5">
          <Clock aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0" />
          {formatTimeRange(start, end)}
        </p>
      </div>
      {isNew && (
        <Badge className="h-6 shrink-0 bg-mint px-3 text-xs font-normal text-success">New</Badge>
      )}
    </article>
  )
}
