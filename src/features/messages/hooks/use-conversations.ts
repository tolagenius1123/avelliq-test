"use client"

import { useMemo } from "react"

import { useNow } from "@/hooks/use-now"

import { createMockConversations } from "../data/mock-conversations"
import { applyMessageState, createEmptyProfessionalConversation } from "../lib/conversations"
import { clientMessageStore } from "../lib/message-store"

export function useConversations() {
  const now = useNow()
  const state = clientMessageStore.useMessageState()

  return useMemo(
    () =>
      now
        ? {
            now,
            ...applyMessageState(
              createMockConversations(now),
              state,
              createEmptyProfessionalConversation
            ),
          }
        : null,
    [now, state]
  )
}
