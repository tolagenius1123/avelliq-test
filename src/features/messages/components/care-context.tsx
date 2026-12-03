import Link from "next/link"

import { describePayment } from "@/features/bookings/lib/payment"
import { bookingDetailsHref } from "@/features/bookings/lib/routes"
import type { Booking } from "@/features/bookings/types"
import { bookingHref } from "@/features/professionals/lib/routes"
import type { Professional } from "@/features/professionals/types"

import type { Message } from "../types"
import { ContextPanel, CONTEXT_ACTION_CLASS } from "./context-panel"
import { LinkedBookingDetails } from "./linked-booking-details"

interface CareContextProps {
  professional: Professional
  booking?: Booking
  messages: Message[]
}

export function CareContext({ professional, booking, messages }: CareContextProps) {
  return (
    <ContextPanel>
      {booking ? (
        <LinkedBookingDetails
          reference={booking.id}
          status={booking.status}
          title={`${booking.service} · ${booking.serviceDetail}`}
          start={booking.start}
          end={booking.end}
          hours={booking.price.hours}
          address={`${booking.care.address} · ${booking.care.city}`}
          notes={`Care for ${booking.care.recipient}. ${booking.care.notes}`}
          amount={describePayment(booking).amount}
          fileCount={messages.filter(({ file }) => file).length}
          href={bookingDetailsHref(booking.id)}
        />
      ) : (
        <>
          <p className="text-muted-foreground">
            You have no booking with {professional.shortName} yet.
          </p>
          <Link href={bookingHref(professional.id)} className={CONTEXT_ACTION_CLASS}>
            Book {professional.shortName}
          </Link>
        </>
      )}
    </ContextPanel>
  )
}
