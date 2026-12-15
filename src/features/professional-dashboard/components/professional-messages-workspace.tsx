"use client"

import type { PropsWithChildren } from "react"

import { MessagesLayout } from "@/features/messages/components/messages-layout"

import { clientConversationHref } from "../lib/routes"

export function ProfessionalMessagesWorkspace({ children }: PropsWithChildren) {
  return (
    <MessagesLayout
      hrefFor={clientConversationHref}
      noun="client"
      noContactsMessage="Clients appear here once they book you."
    >
      {children}
    </MessagesLayout>
  )
}
