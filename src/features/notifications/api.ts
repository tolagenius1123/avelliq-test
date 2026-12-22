import { apiClient } from "@/lib/api/api-client"

import type { AppNotification, NotificationList, NotificationPreferences } from "./types"

const NOTIFICATIONS_PATH = "/v1/notifications"
const PREFERENCES_PATH = `${NOTIFICATIONS_PATH}/preferences`

type NotificationResponse = Omit<AppNotification, "createdAt"> & {
  createdAt: string
}

type NotificationListResponse = Omit<NotificationList, "items"> & {
  items: NotificationResponse[]
}

const toNotification = ({ createdAt, ...notification }: NotificationResponse): AppNotification => ({
  ...notification,
  createdAt: new Date(createdAt),
})

export async function getNotifications(): Promise<NotificationList> {
  const { data } = await apiClient.get<NotificationListResponse>(NOTIFICATIONS_PATH)
  return { ...data, items: data.items.map(toNotification) }
}

export async function markNotificationRead(id: string) {
  const { data } = await apiClient.patch<NotificationResponse>(`${NOTIFICATIONS_PATH}/${id}/read`)
  return toNotification(data)
}

export async function markAllNotificationsRead() {
  await apiClient.post(`${NOTIFICATIONS_PATH}/read-all`)
}

export async function getNotificationPreferences() {
  const { data } = await apiClient.get<NotificationPreferences>(PREFERENCES_PATH)
  return data
}

export async function updateNotificationPreferences(changes: Partial<NotificationPreferences>) {
  await apiClient.patch(PREFERENCES_PATH, changes)
}
