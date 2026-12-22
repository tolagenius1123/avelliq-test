export type NotificationCategory = "BOOKING" | "PAYMENT" | "MESSAGE" | "ACCOUNT"

export type NotificationFilter = NotificationCategory | "ALL"

export interface AppNotification {
  id: string
  category: NotificationCategory
  title: string
  body: string
  /** Dashboard path the notification opens. */
  href: string | null
  isRead: boolean
  createdAt: Date
}

export interface NotificationList {
  items: AppNotification[]
  unreadCount: number
  unreadByCategory: Record<NotificationCategory, number>
}

export type NotificationChannel = "email" | "push" | "sms" | "inApp"

export type NotificationPreferences = Record<NotificationChannel, boolean>
