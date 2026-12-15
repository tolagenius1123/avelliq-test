import { formatTime } from "@/lib/date"
import { cn } from "@/lib/utils"

import type { DeliveryStatus, Message } from "../types"

const DELIVERY_LABELS: Record<DeliveryStatus, string> = {
  sending: "Sending",
  sent: "Sent",
  read: "Read",
}

interface MessageBubbleProps {
  message: Message
  senderName: string
  delivery: DeliveryStatus
}

export function MessageBubble({ message, senderName, delivery }: MessageBubbleProps) {
  const { isOwn, sentAt, text } = message

  return (
    <article
      className={cn(
        "flex w-fit max-w-[85%] flex-col gap-1.5 text-sm leading-[1.3] @3xl/page:max-w-100",
        isOwn && "items-end self-end"
      )}
    >
      <p
        className={cn(
          "rounded-[14px] bg-background p-3 wrap-anywhere whitespace-pre-wrap text-ink-strong",
          isOwn && "bg-primary text-white"
        )}
      >
        <span className="sr-only">{senderName}: </span>
        {text}
      </p>
      <p className="text-muted-foreground">
        <time dateTime={sentAt.toISOString()}>{formatTime(sentAt)}</time>
        {isOwn && ` · ${DELIVERY_LABELS[delivery]}`}
      </p>
    </article>
  )
}
