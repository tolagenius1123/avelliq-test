"use client"

import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

import { getConversations } from "../api"
import { useArchivedIds } from "../lib/archive-store"
import { conversationKeys } from "../lib/conversation-cache"
import { byLatestMessage } from "../lib/conversations"

export function useConversations() {
  const query = useQuery({ queryKey: conversationKeys.list, queryFn: getConversations })
  const archivedIds = useArchivedIds()

  const conversations = useMemo(
    () =>
      query.data
        ?.map((conversation) => ({
          ...conversation,
          isArchived: archivedIds.has(conversation.id),
        }))
        .sort(byLatestMessage),
    [query.data, archivedIds]
  )

  return {
    conversations,
    isError: query.isError,
    isFetching: query.isFetching,
    refetch: query.refetch,
  }
}
