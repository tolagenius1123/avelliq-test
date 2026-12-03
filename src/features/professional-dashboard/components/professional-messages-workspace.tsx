"use client"

import type { PropsWithChildren } from "react"

import { MessagesLayout } from "@/features/messages/components/messages-layout"
import {
  NewMessageDialog,
  type MessageRecipient,
} from "@/features/messages/components/new-message-dialog"

import { CLIENT_LIST } from "../data/clients"
import { useClientConversations } from "../hooks/use-client-conversations"
import { clientConversationHref } from "../lib/routes"

const RECIPIENTS: MessageRecipient[] = CLIENT_LIST.map((client) => ({
  ...client,
  description: "Client",
}))

export function ProfessionalMessagesWorkspace({ children }: PropsWithChildren) {
  const data = useClientConversations()

  return (
    <MessagesLayout
      inbox={
        data && {
          conversations: data.conversations,
          now: data.now,
          hrefFor: clientConversationHref,
          viewer: "professional",
        }
      }
      headerAction={
        <NewMessageDialog recipients={RECIPIENTS} hrefFor={clientConversationHref} noun="client" />
      }
    >
      {children}
    </MessagesLayout>
  )
}
