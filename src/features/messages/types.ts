export type DeliveryStatus = "sending" | "sent" | "read"

export interface Message {
  id: string
  isOwn: boolean
  sentAt: Date
  text: string
  /** Shown before the API has confirmed it. */
  isSending?: boolean
}

export interface ConversationContact {
  id: string
  name: string
  shortName: string
  /** Null for clients. */
  role: string | null
  isVerified: boolean
}

export interface Conversation {
  /** Conversations are one per contact, so they share the contact's id. */
  id: string
  contact: ConversationContact
  lastMessage: Message | null
  unreadCount: number
  /** The contact has read everything sent up to this time. */
  contactLastReadAt: Date | null
  /** False when no booking links the two people any more. */
  canMessage: boolean
  isArchived: boolean
}

export interface MessagePage {
  /** Oldest first. */
  items: Message[]
  hasEarlier: boolean
}

export type InboxFolder = "all" | "unread" | "archived"
