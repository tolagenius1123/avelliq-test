import { apiClient, createEventSource } from "@/lib/api/api-client"

import type { Conversation, Message, MessagePage } from "./types"

interface MessageResponse {
  id: string
  senderId: string
  body: string
  sentAt: string
}

interface ConversationResponse {
  contact: {
    id: string
    fullName: string
    firstName: string
    roleTitle: string | null
    isVerified: boolean
  }
  lastMessage: MessageResponse | null
  unreadCount: number
  contactLastReadAt: string | null
  canMessage: boolean
  isArchived: boolean
}

export interface ConversationEventHandlers {
  /** Runs on every connection, including reconnections after missed events. */
  onConnected: () => void
  /** The browser gave up, usually because the session needs refreshing. */
  onClosed: () => void
  onMessage: (contactId: string, message: Message) => void
  /** Someone read the conversation: the contact, or this user in another tab. */
  onRead: (contactId: string, readAt: Date, isByContact: boolean) => void
}

const CONVERSATIONS_PATH = "/v1/conversations"

const conversationPath = (contactId: string) =>
  `${CONVERSATIONS_PATH}/${encodeURIComponent(contactId)}`

const toMessage = (
  { id, senderId, body, sentAt }: MessageResponse,
  contactId: string
): Message => ({
  id,
  isOwn: senderId !== contactId,
  text: body,
  sentAt: new Date(sentAt),
})

const toConversation = ({
  contact,
  lastMessage,
  contactLastReadAt,
  ...conversation
}: ConversationResponse): Conversation => ({
  ...conversation,
  id: contact.id,
  contact: {
    id: contact.id,
    name: contact.fullName,
    shortName: contact.firstName,
    role: contact.roleTitle,
    isVerified: contact.isVerified,
  },
  lastMessage: lastMessage && toMessage(lastMessage, contact.id),
  contactLastReadAt: contactLastReadAt ? new Date(contactLastReadAt) : null,
})

export async function getConversations() {
  const { data } = await apiClient.get<ConversationResponse[]>(CONVERSATIONS_PATH)
  return data.map(toConversation)
}

/** The latest messages, or the ones sent before the given message. */
export async function getMessages(contactId: string, before?: string): Promise<MessagePage> {
  const { data } = await apiClient.get<{ items: MessageResponse[]; hasEarlier: boolean }>(
    `${conversationPath(contactId)}/messages`,
    { params: { before } }
  )
  return { ...data, items: data.items.map((message) => toMessage(message, contactId)) }
}

export async function sendMessage(contactId: string, { id, text }: Pick<Message, "id" | "text">) {
  const { data } = await apiClient.post<MessageResponse>(
    `${conversationPath(contactId)}/messages`,
    { id, body: text }
  )
  return toMessage(data, contactId)
}

export async function markConversationRead(contactId: string) {
  await apiClient.post(`${conversationPath(contactId)}/read`)
}

export async function setConversationArchived(contactId: string, isArchived: boolean) {
  const path = `${conversationPath(contactId)}/archive`
  await (isArchived ? apiClient.put(path) : apiClient.delete(path))
}

/** Returns a function that disconnects. */
export function subscribeToConversations(handlers: ConversationEventHandlers) {
  const source = createEventSource(`${CONVERSATIONS_PATH}/events`)

  source.addEventListener("open", handlers.onConnected)
  source.addEventListener("error", () => {
    if (source.readyState === EventSource.CLOSED) handlers.onClosed()
  })
  source.addEventListener("message", ({ data }: MessageEvent<string>) => {
    const event = JSON.parse(data) as { contactId: string; message: MessageResponse }
    handlers.onMessage(event.contactId, toMessage(event.message, event.contactId))
  })
  source.addEventListener("read", ({ data }: MessageEvent<string>) => {
    const event = JSON.parse(data) as { contactId: string; readerId: string; readAt: string }
    handlers.onRead(event.contactId, new Date(event.readAt), event.readerId === event.contactId)
  })

  return () => source.close()
}
