"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { setConversationArchived } from "../api"
import { conversationKeys, updateConversation } from "../lib/conversation-cache"

interface SetArchived {
  contactId: string
  isArchived: boolean
}

/** Moves the conversation at once and moves it back if the save fails. */
export function useSetArchived() {
  const queryClient = useQueryClient()
  const show = ({ contactId, isArchived }: SetArchived) =>
    updateConversation(queryClient, contactId, (conversation) => ({ ...conversation, isArchived }))

  return useMutation({
    mutationFn: ({ contactId, isArchived }: SetArchived) =>
      setConversationArchived(contactId, isArchived),
    scope: { id: "conversation-archive" },
    onMutate: async (change) => {
      await queryClient.cancelQueries({ queryKey: conversationKeys.list })
      show(change)
    },
    onSuccess: (_data, { isArchived }) =>
      toast.success(isArchived ? "Conversation archived." : "Conversation moved to inbox."),
    onError: (error, { contactId, isArchived }) => {
      show({ contactId, isArchived: !isArchived })
      toast.error(
        getApiErrorMessage(error, "We couldn't move this conversation. Please try again.")
      )
    },
  })
}
