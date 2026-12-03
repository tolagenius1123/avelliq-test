import type { Professional, ProfessionalPhoto } from "@/features/professionals/types"

export type MessageSender = "client" | "professional"
export type DeliveryStatus = "sent" | "read"

export interface SharedFile {
  name: string
  description: string
}

export interface Message {
  id: string
  sender: MessageSender
  sentAt: Date
  text?: string
  file?: SharedFile
  delivery?: DeliveryStatus
}

export interface ConversationContact {
  id: string
  name: string
  photo?: ProfessionalPhoto
}

export interface Conversation<TContact extends ConversationContact = Professional> {
  /** Conversations are one per contact, so they share the contact's id. */
  id: string
  contact: TContact
  messages: Message[]
  unreadCount: number
  isArchived: boolean
}

export type InboxFolder = "all" | "unread" | "archived"
