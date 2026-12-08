"use client"

import { Calendar, MapPin } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { BookingStatusBadge } from "@/features/bookings/components/booking-status-badge"
import { bookingDetailsHref } from "@/features/bookings/lib/routes"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { getCategoryLabel } from "@/features/professionals/data/categories"
import { useNow } from "@/hooks/use-now"
import {
  formatHours,
  formatMonthDay,
  formatRelativeDay,
  formatTimeRange,
  getHoursBetween,
} from "@/lib/date"
import { cn } from "@/lib/utils"

import { useDashboardOverview } from "../hooks/use-dashboard-queries"
import type { BookingSummary as Booking } from "../types"
import { DashboardCard } from "./dashboard-card"

function BookingSummary({ booking, now }: { booking: Booking; now: Date }) {
  const { professional, serviceCategory, serviceDetail, location, start, end } = booking

  return (
    <>
      <div className="flex items-start gap-4 @[23rem]:gap-5">
        <ProfessionalPortrait
          professional={{ name: professional.fullName }}
          sizes="80px"
          className="size-20 shrink-0 rounded-[12px] text-xl"
        />
        <div className="flex min-w-0 flex-col gap-2 leading-[1.3] text-muted-foreground">
          <h3 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {professional.fullName}
          </h3>
          <p>
            {getCategoryLabel(serviceCategory)} · {serviceDetail}
          </p>
          <p className="flex items-start gap-1.5">
            <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4.25 shrink-0" />
            {location}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-[20px] bg-background p-3 @[23rem]:flex-row @[23rem]:items-center @[23rem]:justify-between @[23rem]:rounded-full @[23rem]:py-1.75 @[23rem]:pr-2.5 @[23rem]:pl-4.25">
        <div className="flex items-center gap-3 leading-[1.3]">
          <Calendar
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-5 shrink-0 text-ink-body"
          />
          <div className="flex flex-col gap-0.5">
            <p className="text-primary">
              {formatRelativeDay(start, now)}, {formatMonthDay(start)}
            </p>
            <p className="text-muted-foreground">
              {formatTimeRange(start, end)} · {formatHours(getHoursBetween(start, end))}
            </p>
          </div>
        </div>
        <Link
          href={bookingDetailsHref(booking.id)}
          className={cn(buttonVariants(), "h-10 rounded-full px-6 font-normal")}
        >
          View booking
        </Link>
      </div>
    </>
  )
}

export function NextBookingCard({ className }: { className?: string }) {
  const now = useNow()
  const { data: overview, isError } = useDashboardOverview()
  const next = overview?.nextBooking

  return (
    <DashboardCard className={className}>
      <CardHeader>
        <CardTitle className="text-xl leading-[1.2] text-ink-strong">
          <h2>Your next bookings</h2>
        </CardTitle>
        {next && (
          <CardAction>
            <BookingStatusBadge status={next.status} />
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="@container flex-1 justify-between gap-6">
        {isError && (
          <p className="text-muted-foreground">We couldn&apos;t load your bookings right now.</p>
        )}
        {!isError && (!overview || !now) && <Skeleton className="h-39.5 rounded-[12px]" />}
        {next && now && <BookingSummary booking={next} now={now} />}
        {overview && !next && (
          <p className="text-muted-foreground">You have no upcoming bookings yet.</p>
        )}
      </CardContent>
    </DashboardCard>
  )
}
