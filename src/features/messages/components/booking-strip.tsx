import Link from "next/link"

import { getLocalTimeZone } from "@/features/bookings/lib/time-zone"
import { formatHours, formatTimeRange, formatWeekdayDate } from "@/lib/date"

interface BookingStripProps {
  href: string
  reference: string
  start: Date
  end: Date
  hours: number
}

export function BookingStrip({ href, reference, start, end, hours }: BookingStripProps) {
  return (
    <Link
      href={href}
      className="flex flex-col gap-1.5 bg-background px-4 py-3 text-sm leading-[1.3] outline-none hover:bg-background/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset @3xl/page:px-5"
    >
      <span className="text-primary">Linked booking · {reference}</span>
      <span className="text-muted-foreground">
        {formatWeekdayDate(start)} · {formatTimeRange(start, end)} · {getLocalTimeZone(start).abbreviation} ·{" "}
        {formatHours(hours)}
      </span>
    </Link>
  )
}
