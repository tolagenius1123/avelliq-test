import type { InfiniteData, QueryClient } from "@tanstack/react-query"

import type { ApiConversation } from "../api"
import type { Message, MessagePage } from "../types"

export const conversationKeys = {
  all: ["conversations"] as const,
  list: ["conversations", "list"] as const,
  messages: (contactId: string) => ["conversations", "messages", contactId] as const,
}

type MessagePages = InfiniteData<MessagePage, string | undefined>

/** A response already on its way may predate the change, so it is requested again. */
async function restartFetch(queryClient: QueryClient, queryKey: readonly unknown[]) {
  if (queryClient.isFetching({ queryKey }) === 0) return
  // Invalidating alone joins a first load that is still running instead of restarting it.
  if (queryClient.getQueryData(queryKey) === undefined)
    await queryClient.cancelQueries({ queryKey })
  await queryClient.invalidateQueries({ queryKey })
}

function updateMessages(
  queryClient: QueryClient,
  contactId: string,
  update: (latest: Message[]) => Message[]
) {
  queryClient.setQueryData<MessagePages>(conversationKeys.messages(contactId), (data) => {
    if (!data) return data
    const [latest, ...earlier] = data.pages
    return { ...data, pages: [{ ...latest, items: update(latest.items) }, ...earlier] }
  })
}

export function updateConversation(
  queryClient: QueryClient,
  contactId: string,
  update: (conversation: ApiConversation) => ApiConversation
) {
  queryClient.setQueryData<ApiConversation[]>(conversationKeys.list, (conversations) =>
    conversations?.map((conversation) =>
      conversation.id === contactId ? update(conversation) : conversation
    )
  )
}

/** Adds a message, or replaces the copy shown while it was being sent. */
export function putMessage(queryClient: QueryClient, contactId: string, message: Message) {
  updateMessages(queryClient, contactId, (latest) =>
    latest.some(({ id }) => id === message.id)
      ? latest.map((existing) => (existing.id === message.id ? message : existing))
      : [...latest, message]
  )
  updateConversation(queryClient, contactId, (conversation) => ({
    ...conversation,
    lastMessage: message,
    unreadCount:
      message.isOwn || conversation.lastMessage?.id === message.id
        ? conversation.unreadCount
        : conversation.unreadCount + 1,
  }))
}

export function removeMessage(queryClient: QueryClient, contactId: string, messageId: string) {
  updateMessages(queryClient, contactId, (latest) => latest.filter(({ id }) => id !== messageId))
  void queryClient.invalidateQueries({ queryKey: conversationKeys.list })
}

export function receiveMessage(queryClient: QueryClient, contactId: string, message: Message) {
  putMessage(queryClient, contactId, message)
  void restartFetch(queryClient, conversationKeys.messages(contactId))

  const isListed = queryClient
    .getQueryData<ApiConversation[]>(conversationKeys.list)
    ?.some(({ id }) => id === contactId)
  if (isListed) void restartFetch(queryClient, conversationKeys.list)
  else void queryClient.invalidateQueries({ queryKey: conversationKeys.list })
}
