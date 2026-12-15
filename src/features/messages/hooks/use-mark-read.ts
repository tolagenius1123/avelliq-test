"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"

import { dashboardKeys } from "@/features/dashboard/hooks/use-dashboard-queries"
import { useIsPageVisible } from "@/hooks/use-is-page-visible"

import { markConversationRead } from "../api"
import { updateConversation } from "../lib/conversation-cache"

/** Marks the open conversation as read, now and as messages arrive, while the page is being looked at. */
export function useMarkRead(contactId: string, isUnread: boolean) {
  const queryClient = useQueryClient()
  const isPageVisible = useIsPageVisible()

  const { mutate } = useMutation({
    mutationFn: markConversationRead,
    onMutate: (id) =>
      updateConversation(queryClient, id, (conversation) => ({ ...conversation, unreadCount: 0 })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: dashboardKeys.overview }),
  })

  useEffect(() => {
    if (isUnread && isPageVisible) mutate(contactId)
  }, [contactId, isUnread, isPageVisible, mutate])
}
