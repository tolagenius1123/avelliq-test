"use client"

import Image from "next/image"
import Link from "next/link"

import chevronIcon from "@/assets/icons/notifications/chevron-right.svg"
import timeIcon from "@/assets/icons/notifications/time.svg"
import { formatTimeAgo } from "@/lib/date"
import { cn } from "@/lib/utils"

import { NOTIFICATION_ICONS } from "../data/categories"
import type { AppNotification } from "../types"

const CARD_CLASS =
  "flex w-full items-start gap-3.5 rounded-[12px] border-[0.5px] border-black/10 bg-white p-3.5 text-left"
const INTERACTIVE_CARD_CLASS =
  "transition-colors outline-none hover:bg-leaf-wash focus-visible:bg-leaf-wash focus-visible:ring-2 focus-visible:ring-ring"

interface NotificationCardProps {
  notification: AppNotification
  now: Date | null
  onOpen: (notification: AppNotification) => void
}

export function NotificationCard({ notification, now, onOpen }: NotificationCardProps) {
  const { category, title, body, href, isRead, createdAt } = notification
  const interactiveClass = cn(CARD_CLASS, INTERACTIVE_CARD_CLASS, !isRead && "bg-leaf-wash")

  const content = (
    <>
      <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-leaf-mist">
        <Image src={NOTIFICATION_ICONS[category]} alt="" width={24} height={24} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="flex flex-col gap-1.5">
          <span className="text-base font-medium text-ink">
            {title}
            {!isRead && <span className="sr-only"> (unread)</span>}
          </span>
          <span className="text-sm leading-[1.38] text-ink-body">{body}</span>
        </span>
        <span className="flex items-center gap-1.25 text-xs leading-[1.3] text-ink-faint">
          <Image src={timeIcon} alt="" width={16} height={16} />
          <time dateTime={createdAt.toISOString()}>{now && formatTimeAgo(createdAt, now)}</time>
        </span>
      </span>
      {!isRead ? (
        <span aria-hidden="true" className="mt-1 size-2.5 shrink-0 rounded-full bg-primary" />
      ) : (
        href && <Image src={chevronIcon} alt="" width={24} height={24} className="shrink-0" />
      )}
    </>
  )

  if (href) {
    return (
      <Link href={href} onClick={() => onOpen(notification)} className={interactiveClass}>
        {content}
      </Link>
    )
  }
  if (!isRead) {
    return (
      <button type="button" onClick={() => onOpen(notification)} className={interactiveClass}>
        {content}
      </button>
    )
  }
  return <div className={CARD_CLASS}>{content}</div>
}
