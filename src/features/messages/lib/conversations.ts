import { formatMonthDay, formatTime, formatWeekday, getDayDifference, isSameDay } from "@/lib/date"

import type { Conversation, DeliveryStatus, Message } from "../types"

const DAYS_SHOWN_AS_WEEKDAY = 7

export const describeMessage = ({ isOwn, text }: Message) => (isOwn ? `You: ${text}` : text)

export function getDeliveryStatus(
  { isSending, sentAt }: Message,
  contactLastReadAt: Date | null
): DeliveryStatus {
  if (isSending) return "sending"
  return contactLastReadAt && contactLastReadAt >= sentAt ? "read" : "sent"
}

export function formatInboxTime(sentAt: Date, now: Date) {
  if (isSameDay(sentAt, now)) return formatTime(sentAt)
  return getDayDifference(sentAt, now) < DAYS_SHOWN_AS_WEEKDAY
    ? formatWeekday(sentAt)
    : formatMonthDay(sentAt)
}

export function matchesSearch({ contact, lastMessage }: Conversation, query: string) {
  const term = query.trim().toLowerCase()
  return [contact.name, lastMessage?.text ?? ""].some((content) =>
    content.toLowerCase().includes(term)
  )
}

/** Latest message first, then contacts nobody has written to yet. */
export const byLatestMessage = (first: Conversation, second: Conversation) =>
  (second.lastMessage?.sentAt.getTime() ?? 0) - (first.lastMessage?.sentAt.getTime() ?? 0)

export function groupByDay(messages: Message[]) {
  return messages.reduce<{ day: Date; messages: Message[] }[]>((groups, message) => {
    const current = groups.at(-1)
    if (current && isSameDay(current.day, message.sentAt)) {
      current.messages.push(message)
      return groups
    }
    return [...groups, { day: message.sentAt, messages: [message] }]
  }, [])
}
