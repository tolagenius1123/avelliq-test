"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { getNotifications, markAllNotificationsRead, markNotificationRead } from "../api"
import type { NotificationList } from "../types"

export const notificationKeys = {
  list: ["notifications"] as const,
}

/** Picks up notifications created by someone else's action, such as a client booking a professional. */
const POLL_INTERVAL_MS = 60_000

export function useNotifications() {
  return useQuery({
    queryKey: notificationKeys.list,
    queryFn: getNotifications,
    refetchInterval: POLL_INTERVAL_MS,
    meta: { refreshAfterMutations: true },
  })
}

function markRead(list: NotificationList, ids: ReadonlySet<string> | "all"): NotificationList {
  const unreadByCategory = { ...list.unreadByCategory }
  let unreadCount = list.unreadCount

  const items = list.items.map((notification) => {
    if (notification.isRead || (ids !== "all" && !ids.has(notification.id))) return notification
    unreadByCategory[notification.category] -= 1
    unreadCount -= 1
    return { ...notification, isRead: true }
  })

  if (ids === "all") {
    return {
      items,
      unreadCount: 0,
      unreadByCategory: Object.fromEntries(
        Object.keys(unreadByCategory).map((category) => [category, 0])
      ) as NotificationList["unreadByCategory"],
    }
  }
  return { items, unreadCount, unreadByCategory }
}

/** Updates the list straight away; the refetch after the mutation settles any difference. */
function useOptimisticRead<TVariables>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
  toIds: (variables: TVariables) => ReadonlySet<string> | "all"
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.list })
      const previous = queryClient.getQueryData<NotificationList>(notificationKeys.list)
      if (previous) {
        queryClient.setQueryData(notificationKeys.list, markRead(previous, toIds(variables)))
      }
      return { previous }
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) queryClient.setQueryData(notificationKeys.list, context.previous)
    },
  })
}

export function useMarkNotificationRead() {
  return useOptimisticRead(markNotificationRead, (id: string) => new Set([id]))
}

export function useMarkAllNotificationsRead() {
  return useOptimisticRead(markAllNotificationsRead, () => "all")
}
