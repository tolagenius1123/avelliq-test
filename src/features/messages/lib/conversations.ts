import { getProfessional } from "@/features/professionals/data/professionals"
import { formatMonthDay, formatTime, formatWeekday, getDayDifference, isSameDay } from "@/lib/date"

import type { Conversation, ConversationContact, Message, MessageSender } from "../types"
import type { MessageState } from "./message-store"

const DAYS_SHOWN_AS_WEEKDAY = 7

export function createEmptyConversation<TContact extends ConversationContact>(
  contact: TContact
): Conversation<TContact> {
  return { id: contact.id, contact, messages: [], unreadCount: 0, isArchived: false }
}

export const createEmptyProfessionalConversation = (professionalId: string) =>
  createEmptyConversation(getProfessional(professionalId))

export const getLastMessage = ({ messages }: Pick<Conversation<ConversationContact>, "messages">) =>
  messages.at(-1)

export function describeMessage({ sender, text, file }: Message, viewer: MessageSender) {
  const summary = text ?? file?.name ?? ""
  return sender === viewer ? `You: ${summary}` : summary
}

export function formatInboxTime(sentAt: Date, now: Date) {
  if (isSameDay(sentAt, now)) return formatTime(sentAt)
  return getDayDifference(sentAt, now) < DAYS_SHOWN_AS_WEEKDAY
    ? formatWeekday(sentAt)
    : formatMonthDay(sentAt)
}

export function matchesSearch(
  { contact, messages }: Conversation<ConversationContact>,
  query: string
) {
  const term = query.trim().toLowerCase()
  return [contact.name, ...messages.map(({ text, file }) => text ?? file?.name ?? "")].some(
    (content) => content.toLowerCase().includes(term)
  )
}

export function groupByDay(messages: Message[]) {
  return messages.reduce<{ day: Date; messages: Message[] }[]>((groups, message) => {
    const current = groups.at(-1)
    if (current && isSameDay(current.day, message.sentAt)) {
      return [...groups.slice(0, -1), { ...current, messages: [...current.messages, message] }]
    }
    return [...groups, { day: message.sentAt, messages: [message] }]
  }, [])
}

const getLastSentTime = (conversation: Conversation<ConversationContact>) =>
  getLastMessage(conversation)?.sentAt.getTime() ?? 0

/** Layers what happened this session over the loaded conversations, newest first. */
export function applyMessageState<TContact extends ConversationContact>(
  existing: Conversation<TContact>[],
  { sent, readIds, archivedIds }: MessageState,
  createEmpty: (id: string) => Conversation<TContact>
) {
  const started = Object.keys(sent)
    .filter((id) => !existing.some((conversation) => conversation.id === id))
    .map(createEmpty)

  const conversations = [...existing, ...started]
    .map((conversation) => ({
      ...conversation,
      messages: [...conversation.messages, ...(sent[conversation.id] ?? [])],
      unreadCount: readIds.includes(conversation.id) ? 0 : conversation.unreadCount,
      isArchived: archivedIds.includes(conversation.id),
    }))
    .sort((first, second) => getLastSentTime(second) - getLastSentTime(first))

  return {
    conversations,
    unreadTotal: conversations.reduce((total, { unreadCount }) => total + unreadCount, 0),
  }
}
