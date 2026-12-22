"use client"

import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

import { getConversations } from "../api"
import { conversationKeys } from "../lib/conversation-cache"
import { byLatestMessage } from "../lib/conversations"

export function useConversations() {
  const query = useQuery({ queryKey: conversationKeys.list, queryFn: getConversations })
  const conversations = useMemo(() => query.data?.toSorted(byLatestMessage), [query.data])

  return {
    conversations,
    isError: query.isError,
    isFetching: query.isFetching,
    refetch: query.refetch,
  }
}
