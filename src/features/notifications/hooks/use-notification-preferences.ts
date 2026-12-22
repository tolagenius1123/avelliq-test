"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { getNotificationPreferences, updateNotificationPreferences } from "../api"
import type { NotificationChannel, NotificationPreferences } from "../types"

const preferencesKey = ["notification-preferences"] as const

interface SetPreference {
  channel: NotificationChannel
  isEnabled: boolean
}

export const useNotificationPreferences = () =>
  useQuery({ queryKey: preferencesKey, queryFn: getNotificationPreferences })

/** Flips the switch at once and flips it back if the save fails. */
export function useSetNotificationPreference() {
  const queryClient = useQueryClient()
  const show = ({ channel, isEnabled }: SetPreference) =>
    queryClient.setQueryData<NotificationPreferences>(
      preferencesKey,
      (preferences) => preferences && { ...preferences, [channel]: isEnabled }
    )

  return useMutation({
    mutationFn: ({ channel, isEnabled }: SetPreference) =>
      updateNotificationPreferences({ [channel]: isEnabled }),
    scope: { id: "notification-preferences" },
    onMutate: async (change) => {
      await queryClient.cancelQueries({ queryKey: preferencesKey })
      show(change)
    },
    onError: (error, { channel, isEnabled }) => {
      show({ channel, isEnabled: !isEnabled })
      toast.error(getApiErrorMessage(error, "We couldn't save your preference. Please try again."))
    },
  })
}
