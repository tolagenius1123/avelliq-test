import { CalendarDays } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { formatCompactCurrency } from "@/lib/currency"
import { formatMonthDayYear } from "@/lib/date"
import { cn } from "@/lib/utils"

import type { UpcomingEarnings } from "../types"

export function UpcomingEarningsCard({ amount, bookings, nextStart }: UpcomingEarnings) {
  return (
    <section
      aria-labelledby="upcoming-earnings-title"
      className="flex flex-col gap-5 rounded-[16px] bg-primary p-5 text-primary-foreground"
    >
      <div className="flex flex-col gap-3">
        <h2 id="upcoming-earnings-title" className="font-heading text-xl leading-[1.2]">
          Upcoming Earnings
        </h2>
        <p className="font-heading text-5xl leading-none">{formatCompactCurrency(amount)}</p>
        <p className="text-sm leading-[1.4]">
          {bookings === 0
            ? "Paid bookings show here until the care is done."
            : `From ${bookings} paid ${bookings === 1 ? "booking" : "bookings"} still to complete.`}
        </p>
      </div>
      {nextStart && (
        <p className="flex items-center gap-3 text-base leading-[1.3]">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[6px] bg-white/90 text-primary">
            <CalendarDays aria-hidden="true" strokeWidth={1.5} className="size-5" />
          </span>
          Next booking {formatMonthDayYear(nextStart)}
        </p>
      )}
      <Link
        href={ROUTES.professionalBookings}
        className={cn(buttonVariants({ variant: "white", size: "pill" }), "font-normal")}
      >
        View Bookings
      </Link>
    </section>
  )
}
