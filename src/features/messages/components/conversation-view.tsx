"use client"

import { CalendarDays, User } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { ROUTES } from "@/config/site"
import { bookingDetailsHref } from "@/features/bookings/lib/routes"
import { profileHref } from "@/features/professionals/lib/routes"

import { useConversations } from "../hooks/use-conversations"
import { useLinkedBooking } from "../hooks/use-linked-booking"
import { createEmptyProfessionalConversation } from "../lib/conversations"
import { clientMessageStore } from "../lib/message-store"
import type { Conversation } from "../types"
import { BookingStrip } from "./booking-strip"
import { CareContext } from "./care-context"
import { ConversationHeader } from "./conversation-header"
import { ConversationPane, ConversationPaneSkeleton } from "./conversation-pane"

function ProfessionalConversation({ conversation }: { conversation: Conversation }) {
  const { id, contact: professional, messages } = conversation
  const booking = useLinkedBooking(id)

  return (
    <ConversationPane
      conversationId={id}
      messages={messages}
      contactName={professional.name}
      emptyHint={`Say hello to ${professional.shortName}. Share what you need and ask about availability.`}
      viewer="client"
      onSend={(text) => clientMessageStore.sendMessage(id, text)}
      header={
        <ConversationHeader
          conversation={conversation}
          subtitle={`Care professional${professional.isVerified ? " · Verified" : ""}`}
          backHref={ROUTES.messages}
          store={clientMessageStore}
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
      context={<CareContext professional={professional} booking={booking} messages={messages} />}
    />
  )
}

interface ConversationViewProps {
  /** Omitted on the inbox route, where the latest conversation is previewed without being marked as read. */
  conversationId?: string
}

export function ConversationView({ conversationId }: ConversationViewProps) {
  const data = useConversations()

  useEffect(() => {
    if (conversationId) clientMessageStore.markAsRead(conversationId)
  }, [conversationId])

  if (!data) return <ConversationPaneSkeleton />

  const conversation = conversationId
    ? (data.conversations.find(({ id }) => id === conversationId) ??
      createEmptyProfessionalConversation(conversationId))
    : data.conversations[0]

  return <ProfessionalConversation conversation={conversation} />
}
