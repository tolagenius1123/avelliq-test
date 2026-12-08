import type { Conversation, Message } from "@/features/messages/types"
import { addDays, formatLongWeekday, parseLocalDateTime, toIsoDate } from "@/lib/date"

import type { CareClient } from "../types"
import { CLIENTS } from "./clients"

export type ClientConversation = Conversation<CareClient>

type MessageTemplate = Omit<Message, "id" | "sentAt" | "text"> & {
  time: string
  text?: string
}

interface ConversationTemplate {
  client: CareClient
  /** Days from today to the exchange and to the job being discussed. */
  sentDayOffset: number
  jobDayOffset: number
  unreadCount?: number
  messages: (jobDay: string) => MessageTemplate[]
}

const CONVERSATION_TEMPLATES: ConversationTemplate[] = [
  {
    client: CLIENTS.eneomaAdebayo,
    sentDayOffset: 0,
    jobDayOffset: 4,
    messages: (jobDay) => [
      {
        sender: "professional",
        time: "10:18",
        text: `Hi! I've reviewed Jamie's care notes for ${jobDay}. I'm looking forward to meeting your family.`,
        delivery: "read",
      },
      {
        sender: "client",
        time: "10:19",
        file: {
          name: "Jamie-care-notes.pdf",
          description: "Shared care notes",
        },
      },
      {
        sender: "client",
        time: "10:20",
        text: "Thank you! Could you help with homework first, then prepare a light snack?",
      },
      {
        sender: "professional",
        time: "10:24",
        text: "Of course. Homework first, then a light snack. Is there anything else I should know?",
        delivery: "read",
      },
    ],
  },
  {
    client: CLIENTS.emilyChen,
    sentDayOffset: -1,
    jobDayOffset: 2,
    messages: (jobDay) => [
      {
        sender: "professional",
        time: "09:32",
        text: `Hi Emily! I'm checking in about ${jobDay}'s babysitting.`,
        delivery: "read",
      },
      {
        sender: "client",
        time: "09:36",
        text: "Hi! We're looking forward to seeing you at 10 AM.",
      },
      {
        sender: "professional",
        time: "09:40",
        text: `See you on ${jobDay}. Thank you!`,
        delivery: "read",
      },
    ],
  },
  {
    client: CLIENTS.graceOkafor,
    sentDayOffset: -2,
    jobDayOffset: 6,
    unreadCount: 2,
    messages: () => [
      {
        sender: "client",
        time: "16:18",
        text: "Hello, thank you for accepting the visit. My mother is looking forward to it.",
      },
      {
        sender: "client",
        time: "16:20",
        text: "Could you share what time you expect to arrive?",
      },
    ],
  },
]

export function createMockClientConversations(today: Date): ClientConversation[] {
  return CONVERSATION_TEMPLATES.map(
    ({ client, sentDayOffset, jobDayOffset, unreadCount = 0, messages }) => {
      const sentDay = toIsoDate(addDays(today, sentDayOffset))
      const jobDay = formatLongWeekday(addDays(today, jobDayOffset))

      return {
        id: client.id,
        contact: client,
        messages: messages(jobDay).map(({ time, ...message }, index) => ({
          ...message,
          id: `${client.id}-${index}`,
          sentAt: parseLocalDateTime(sentDay, time),
        })),
        unreadCount,
        isArchived: false,
      }
    }
  )
}
