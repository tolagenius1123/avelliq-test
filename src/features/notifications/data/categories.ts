import type { StaticImageData } from "next/image"

import accountIcon from "@/assets/icons/notifications/account.svg"
import bookingIcon from "@/assets/icons/notifications/booking.svg"
import messageIcon from "@/assets/icons/notifications/message.svg"
import paymentIcon from "@/assets/icons/notifications/payment.svg"

import type { NotificationCategory, NotificationFilter } from "../types"

export const NOTIFICATION_ICONS: Record<NotificationCategory, StaticImageData> = {
  BOOKING: bookingIcon,
  PAYMENT: paymentIcon,
  MESSAGE: messageIcon,
  ACCOUNT: accountIcon,
}

/** Account notifications (welcome, profile, security) appear under All only. */
export const NOTIFICATION_FILTERS: {
  value: NotificationFilter
  label: string
  noun?: string
}[] = [
  { value: "ALL", label: "All" },
  { value: "BOOKING", label: "Bookings", noun: "booking" },
  { value: "PAYMENT", label: "Payments", noun: "payment" },
  { value: "MESSAGE", label: "Messages", noun: "message" },
]
