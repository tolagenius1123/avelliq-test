"use client"

import { CalendarDays } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { ROUTES } from "@/config/site"
import { BookingStrip } from "@/features/messages/components/booking-strip"
import { ContextPanel } from "@/features/messages/components/context-panel"
import { ConversationHeader } from "@/features/messages/components/conversation-header"
import {
  ConversationPane,
  ConversationPaneSkeleton,
} from "@/features/messages/components/conversation-pane"
import { LinkedBookingDetails } from "@/features/messages/components/linked-booking-details"

import type { ClientConversation } from "../data/mock-client-conversations"
import {
  createEmptyClientConversation,
  useClientConversations,
} from "../hooks/use-client-conversations"
import { useLinkedJob } from "../hooks/use-linked-job"
import { describeJobAmount } from "../lib/job-status"
import { professionalMessageStore } from "../lib/message-store"
import { jobDetailsHref } from "../lib/routes"

function ClientConversationPanes({ conversation }: { conversation: ClientConversation }) {
  const { id, contact: client, messages } = conversation
  const job = useLinkedJob(id)

  return (
    <ConversationPane
      conversationId={id}
      messages={messages}
      contactName={client.name}
      emptyHint={`Say hello to ${client.name}. Introduce yourself and confirm the care details.`}
      viewer="professional"
      onSend={(text) => professionalMessageStore.sendMessage(id, text)}
      header={
        <ConversationHeader
          conversation={conversation}
          subtitle={`Client${client.isVerified ? " · Verified" : ""}`}
          backHref={ROUTES.professionalMessages}
          store={professionalMessageStore}
          menuItems={
            job && (
              <DropdownMenuItem render={<Link href={jobDetailsHref(job.id)} />}>
                <CalendarDays aria-hidden="true" />
                View booking
              </DropdownMenuItem>
            )
          }
        />
      }
      bookingStrip={
        job && (
          <BookingStrip
            href={jobDetailsHref(job.id)}
            reference={job.id}
            start={job.start}
            end={job.end}
            hours={job.hours}
          />
        )
      }
      context={
        <ContextPanel>
          {job ? (
            <LinkedBookingDetails
              reference={job.id}
              status={job.status}
              title={`${job.service} · ${job.serviceDetail}`}
              start={job.start}
              end={job.end}
              hours={job.hours}
              address={`${job.address} · ${job.city}`}
              notes={job.notes}
              amount={describeJobAmount(job)}
              fileCount={messages.filter(({ file }) => file).length}
              href={jobDetailsHref(job.id)}
            />
          ) : (
            <p className="text-muted-foreground">You have no booking with {client.name} yet.</p>
          )}
        </ContextPanel>
      }
    />
  )
}

interface ProfessionalConversationViewProps {
  /** Omitted on the inbox route, where the latest conversation is previewed without being marked as read. */
  conversationId?: string
}

export function ProfessionalConversationView({
  conversationId,
}: ProfessionalConversationViewProps) {
  const data = useClientConversations()

  useEffect(() => {
    if (conversationId) professionalMessageStore.markAsRead(conversationId)
  }, [conversationId])

  if (!data) return <ConversationPaneSkeleton />

  const conversation = conversationId
    ? (data.conversations.find(({ id }) => id === conversationId) ??
      createEmptyClientConversation(conversationId))
    : data.conversations.at(0)

  return conversation ? <ClientConversationPanes conversation={conversation} /> : null
}
