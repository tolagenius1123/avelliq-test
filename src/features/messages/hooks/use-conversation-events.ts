"use client"

import { useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"

import { notificationKeys } from "@/features/notifications/hooks/use-notifications"

import { subscribeToConversations } from "../api"
import { conversationKeys, receiveMessage, updateConversation } from "../lib/conversation-cache"

const MIN_RECONNECT_DELAY_MS = 3_000
const MAX_RECONNECT_DELAY_MS = 60_000

/** Keeps the loaded conversations live for as long as the calling component is mounted. */
export function useConversationEvents() {
  const queryClient = useQueryClient()

  useEffect(() => {
    let disconnect: () => void
    let reconnectTimer: number | undefined
    let reconnectDelay = MIN_RECONNECT_DELAY_MS
    let isActive = true

    const refreshConversations = () =>
      queryClient.invalidateQueries({ queryKey: conversationKeys.all })

    const connect = () => {
      disconnect = subscribeToConversations({
        onConnected: () => {
          reconnectDelay = MIN_RECONNECT_DELAY_MS
          void refreshConversations()
        },
        onClosed: () => {
          reconnectTimer = window.setTimeout(async () => {
            // An event stream cannot refresh an expired session itself; an ordinary request does.
            await refreshConversations()
            if (isActive) connect()
          }, reconnectDelay)
          reconnectDelay = Math.min(reconnectDelay * 2, MAX_RECONNECT_DELAY_MS)
        },
        onMessage: (contactId, message) => {
          receiveMessage(queryClient, contactId, message)
          if (!message.isOwn) {
            void queryClient.invalidateQueries({ queryKey: notificationKeys.list })
          }
        },
        onRead: (contactId, readAt, isByContact) =>
          updateConversation(queryClient, contactId, (conversation) =>
            isByContact
              ? { ...conversation, contactLastReadAt: readAt }
              : { ...conversation, unreadCount: 0 }
          ),
      })
    }

    connect()
    return () => {
      isActive = false
      window.clearTimeout(reconnectTimer)
      disconnect()
    }
  }, [queryClient])
}
