"use client"

import { createContext, use } from "react"

interface SelectedConversation {
  id?: string
  /** False while the latest conversation is only previewed on the inbox route, which leaves it unread. */
  isOpen: boolean
  /** Keeps a previewed conversation in place once the user interacts with it. */
  open: (id: string) => void
}

const SelectedConversationContext = createContext<SelectedConversation | null>(null)

export const SelectedConversationProvider = SelectedConversationContext.Provider

export function useSelectedConversation() {
  const selection = use(SelectedConversationContext)
  if (!selection) throw new Error("useSelectedConversation must be used inside MessagesLayout")
  return selection
}
