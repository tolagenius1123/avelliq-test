"use client"

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useMemo } from "react"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { getMessages, sendMessage } from "../api"
import { conversationKeys, putMessage, removeMessage } from "../lib/conversation-cache"
import type { Message } from "../types"

const SEND_ERROR_MESSAGE = "We couldn't send your message. Please try again."

/** Pages run from the latest back; the returned messages are oldest first. */
export function useMessages(contactId: string) {
  const query = useInfiniteQuery({
    queryKey: conversationKeys.messages(contactId),
    queryFn: ({ pageParam }) => getMessages(contactId, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: ({ items, hasEarlier }) => (hasEarlier ? items.at(0)?.id : undefined),
  })

  const messages = useMemo(
    () => query.data?.pages.toReversed().flatMap(({ items }) => items),
    [query.data]
  )

  return { ...query, messages }
}

/** Shows the message straight away and takes it back if the API refuses it. */
export function useSendMessage(contactId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (message: Message) => sendMessage(contactId, message),
    onMutate: (message) => putMessage(queryClient, contactId, message),
    onSuccess: (message) => putMessage(queryClient, contactId, message),
    onError: (error, { id }) => {
      removeMessage(queryClient, contactId, id)
      toast.error(getApiErrorMessage(error, SEND_ERROR_MESSAGE))
    },
  })
}
