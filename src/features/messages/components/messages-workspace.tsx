"use client"

import type { PropsWithChildren } from "react"

import { conversationHref } from "../lib/routes"
import { MessagesLayout } from "./messages-layout"

export function MessagesWorkspace({ children }: PropsWithChildren) {
  return (
    <MessagesLayout
      hrefFor={conversationHref}
      noun="professional"
      noContactsMessage="Book a professional to start chatting with them."
    >
      {children}
    </MessagesLayout>
  )
}
