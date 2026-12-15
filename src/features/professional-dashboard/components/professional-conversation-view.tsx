"use client"

import { CalendarDays } from "lucide-react"
import Link from "next/link"

import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { ROUTES } from "@/config/site"
import { BookingStrip } from "@/features/messages/components/booking-strip"
import { ContextPanel } from "@/features/messages/components/context-panel"
import { ConversationHeader } from "@/features/messages/components/conversation-header"
import {
  ConversationPane,
  NoConversation,
  SelectedConversationPane,
} from "@/features/messages/components/conversation-pane"
import { LinkedBookingDetails } from "@/features/messages/components/linked-booking-details"
import type { Conversation } from "@/features/messages/types"

import { useLinkedJob } from "../hooks/use-linked-job"
import { describeJobAmount } from "../lib/job-status"
import { jobDetailsHref } from "../lib/routes"

function ClientConversation({ conversation }: { conversation: Conversation }) {
  const { id, contact: client } = conversation
  const job = useLinkedJob(id)

  return (
    <ConversationPane
      conversation={conversation}
      emptyHint={`Say hello to ${client.shortName}. Introduce yourself and confirm the care details.`}
      header={
        <ConversationHeader
          conversation={conversation}
          subtitle="Client"
          backHref={ROUTES.professionalMessages}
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

export function ProfessionalConversationView() {
  return (
    <SelectedConversationPane
      renderMissing={(clientId) => (
        <NoConversation
          title={clientId ? "No booking with this client" : "No conversations yet"}
          description="You can message a client as soon as they have a booking with you."
        />
      )}
    >
      {(conversation) => <ClientConversation conversation={conversation} />}
    </SelectedConversationPane>
  )
}
