"use client"

import { useState } from "react"

import { useNotifications } from "../hooks/use-notifications"
import { BellButton } from "./bell-button"
import { NotificationsSheet } from "./notifications-sheet"

export function NotificationsButton() {
  const [isOpen, setIsOpen] = useState(false)
  const { data } = useNotifications()

  return (
    <>
      <BellButton
        unread={data?.unreadCount ?? 0}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      />
      <NotificationsSheet open={isOpen} onOpenChange={setIsOpen} />
    </>
  )
}
