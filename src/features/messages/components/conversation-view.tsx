"use client"

import { CalendarDays, User } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { ROUTES } from "@/config/site"
import { bookingDetailsHref } from "@/features/bookings/lib/routes"
import { bookingHref, profileHref } from "@/features/professionals/lib/routes"

import { useLinkedBooking } from "../hooks/use-linked-booking"
import type { Conversation } from "../types"
import { BookingStrip } from "./booking-strip"
import { CareContext } from "./care-context"
import { ConversationHeader } from "./conversation-header"
import { ConversationPane, NoConversation, SelectedConversationPane } from "./conversation-pane"

function ProfessionalConversation({ conversation }: { conversation: Conversation }) {
  const { id, contact: professional } = conversation
  const booking = useLinkedBooking(id)

  return (
    <ConversationPane
      conversation={conversation}
      emptyHint={`Say hello to ${professional.shortName}. Share what you need before your booking.`}
      header={
        <ConversationHeader
          conversation={conversation}
          subtitle={`Care professional${professional.isVerified ? " · Verified" : ""}`}
          backHref={ROUTES.messages}
          menuItems={
            <>
              <DropdownMenuItem render={<Link href={profileHref(id)} />}>
                <User aria-hidden="true" />
                View profile
              </DropdownMenuItem>
              {booking && (
                <DropdownMenuItem render={<Link href={bookingDetailsHref(booking.id)} />}>
                  <CalendarDays aria-hidden="true" />
                  View booking
                </DropdownMenuItem>
              )}
            </>
          }
        />
      }
      bookingStrip={
        booking && (
          <BookingStrip
            href={bookingDetailsHref(booking.id)}
            reference={booking.id}
            start={booking.start}
            end={booking.end}
            hours={booking.price.hours}
          />
        )
      }
      context={<CareContext professional={professional} booking={booking} />}
    />
  )
}

export function ConversationView() {
  return (
    <SelectedConversationPane
      renderMissing={(professionalId) => (
        <NoConversation
          title={professionalId ? "Book to start chatting" : "No conversations yet"}
          description="You can message a professional as soon as you have a booking with them."
          action={
            <Link
              href={professionalId ? bookingHref(professionalId) : ROUTES.findCare}
              className={buttonVariants({ size: "pill-sm" })}
            >
              {professionalId ? "Book now" : "Find care"}
            </Link>
          }
        />
      )}
    >
      {(conversation) => <ProfessionalConversation conversation={conversation} />}
    </SelectedConversationPane>
  )
}
