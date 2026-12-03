"use client"

import { useSyncExternalStore } from "react"

import type { Message, MessageSender } from "../types"

export interface MessageState {
  sent: Record<string, Message[]>
  readIds: string[]
  archivedIds: string[]
}

const INITIAL_STATE: MessageState = { sent: {}, readIds: [], archivedIds: [] }

/** One store per role, because client and professional conversations can share contact ids. */
export function createMessageStore(sender: MessageSender) {
  let state = INITIAL_STATE
  const listeners = new Set<() => void>()

  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  const update = (changes: Partial<MessageState>) => {
    state = { ...state, ...changes }
    listeners.forEach((notify) => notify())
  }

  return {
    sendMessage(conversationId: string, text: string) {
      const previous = state.sent[conversationId] ?? []
      const message: Message = {
        id: `${conversationId}-sent-${previous.length}`,
        sender,
        sentAt: new Date(),
        text,
        delivery: "sent",
      }

      update({
        sent: { ...state.sent, [conversationId]: [...previous, message] },
        archivedIds: state.archivedIds.filter((id) => id !== conversationId),
      })
    },

    markAsRead(conversationId: string) {
      if (state.readIds.includes(conversationId)) return
      update({ readIds: [...state.readIds, conversationId] })
    },

    toggleArchived(conversationId: string) {
      const { archivedIds } = state
      update({
        archivedIds: archivedIds.includes(conversationId)
          ? archivedIds.filter((id) => id !== conversationId)
          : [...archivedIds, conversationId],
      })
    },

    /** Kept in memory only, so private conversations never reach browser storage. */
    useMessageState: () =>
      useSyncExternalStore(
        subscribe,
        () => state,
        () => INITIAL_STATE
      ),
  }
}

export type MessageStore = ReturnType<typeof createMessageStore>

export const clientMessageStore = createMessageStore("client")
