"use client"

import { useMemo } from "react"

import { applyMessageState, createEmptyConversation } from "@/features/messages/lib/conversations"
import { useNow } from "@/hooks/use-now"

import { findClient } from "../data/clients"
import { createMockClientConversations } from "../data/mock-client-conversations"
import { professionalMessageStore } from "../lib/message-store"

export const createEmptyClientConversation = (clientId: string) =>
  createEmptyConversation(findClient(clientId) ?? { id: clientId, name: "Client" })

export function useClientConversations() {
  const now = useNow()
  const state = professionalMessageStore.useMessageState()

  return useMemo(
    () =>
      now
        ? {
            now,
            ...applyMessageState(
              createMockClientConversations(now),
              state,
              createEmptyClientConversation
            ),
          }
        : null,
    [now, state]
  )
}
