import { Calendar, Clock, MapPin, type LucideIcon } from "lucide-react"
import Link from "next/link"

import { ComingSoonButton } from "@/components/shared/coming-soon-button"
import { Separator } from "@/components/ui/separator"
import {
  BookingStatusBadge,
  type BookingBadgeStatus,
} from "@/features/bookings/components/booking-status-badge"
import { getLocalTimeZone } from "@/features/bookings/lib/time-zone"
import { formatHours, formatTimeRange, formatWeekdayDate } from "@/lib/date"

import { CONTEXT_ACTION_CLASS } from "./context-panel"

interface LinkedBookingDetailsProps {
  reference: string
  status: BookingBadgeStatus
  title: string
  start: Date
  end: Date
  hours: number
  address: string
  notes: string
  amount: string
  fileCount: number
  href: string
}

/** The booking a conversation is about, from either side of it. */
export function LinkedBookingDetails({
  reference,
  status,
  title,
  start,
  end,
  hours,
  address,
  notes,
  amount,
  fileCount,
  href,
}: LinkedBookingDetailsProps) {
  const facts: { icon: LucideIcon; text: string }[] = [
    { icon: Calendar, text: formatWeekdayDate(start) },
    {
      icon: Clock,
      text: `${formatTimeRange(start, end)} · ${getLocalTimeZone(start).abbreviation} · ${formatHours(hours)}`,
    },
    { icon: MapPin, text: address },
  ]

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <BookingStatusBadge status={status} compact />
        <Separator orientation="vertical" className="h-7 self-center! bg-support/50" />
        <span className="text-muted-foreground">{reference}</span>
      </div>
      <p className="text-base leading-[1.4] text-ink-strong">{title}</p>
      <ul className="flex flex-col gap-3.5 text-muted-foreground">
        {facts.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-start gap-2">
            <Icon aria-hidden="true" strokeWidth={1.5} className="size-4.5 shrink-0 text-ink-strong" />
            {text}
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground">{notes}</p>
      <p className="font-heading text-xl leading-[1.2] font-medium text-primary">{amount}</p>
      {fileCount > 0 && (
        <ComingSoonButton
          variant="link"
          className="relative h-auto self-start p-0 font-normal after:absolute after:-inset-2"
        >
          Shared files ({fileCount})
        </ComingSoonButton>
      )}
      <Link href={href} className={CONTEXT_ACTION_CLASS}>
        View booking
      </Link>
    </>
  )
}
