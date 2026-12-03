"use client"

import type { PropsWithChildren } from "react"

import { getCategoryLabel } from "@/features/professionals/data/categories"
import { PROFESSIONALS } from "@/features/professionals/data/professionals"

import { useConversations } from "../hooks/use-conversations"
import { conversationHref } from "../lib/routes"
import { MessagesLayout } from "./messages-layout"
import { NewMessageDialog, type MessageRecipient } from "./new-message-dialog"

const RECIPIENTS: MessageRecipient[] = PROFESSIONALS.map(({ id, name, photo, role, category }) => ({
  id,
  name,
  photo,
  description: `${role} · ${getCategoryLabel(category)}`,
}))

export function MessagesWorkspace({ children }: PropsWithChildren) {
  const data = useConversations()

  return (
    <MessagesLayout
      inbox={
        data && {
          conversations: data.conversations,
          now: data.now,
          hrefFor: conversationHref,
          viewer: "client",
        }
      }
      headerAction={
        <NewMessageDialog recipients={RECIPIENTS} hrefFor={conversationHref} noun="professional" />
      }
    >
      {children}
    </MessagesLayout>
  )
}
