"use client"

import { useEffect, useLayoutEffect, useRef } from "react"

import { Button } from "@/components/ui/button"
import { formatLongWeekdayMonthDay, toIsoDate } from "@/lib/date"

import { getDeliveryStatus, groupByDay } from "../lib/conversations"
import type { Message } from "../types"
import { MessageBubble } from "./message-bubble"

/** Close enough to the end to count as reading the latest message. */
const BOTTOM_THRESHOLD_PX = 48

interface MessageStreamProps {
  messages: Message[]
  contactName: string
  contactLastReadAt: Date | null
  emptyHint: string
  hasEarlier: boolean
  isLoadingEarlier: boolean
  onLoadEarlier: () => void
}

export function MessageStream({
  messages,
  contactName,
  contactLastReadAt,
  emptyHint,
  hasEarlier,
  isLoadingEarlier,
  onLoadEarlier,
}: MessageStreamProps) {
  const streamRef = useRef<HTMLDivElement>(null)
  const previousHeight = useRef(0)
  const previousTop = useRef(0)
  const isAtBottom = useRef(true)
  const firstMessageId = messages.at(0)?.id
  const lastMessage = messages.at(-1)
  const lastMessageId = lastMessage?.id
  const isLastMessageOwn = lastMessage?.isOwn

  const scrollToBottom = () => {
    const stream = streamRef.current
    stream?.scrollTo({ top: stream.scrollHeight })
  }

  // Only moving up leaves the bottom: the stream shrinking can also put distance between them.
  const handleScroll = () => {
    const stream = streamRef.current
    if (!stream) return
    const distance = stream.scrollHeight - stream.scrollTop - stream.clientHeight
    if (distance < BOTTOM_THRESHOLD_PX) isAtBottom.current = true
    else if (stream.scrollTop < previousTop.current) isAtBottom.current = false
    previousTop.current = stream.scrollTop
  }

  // Earlier messages are added above, so the view moves down by their height to stay in place.
  useLayoutEffect(() => {
    const stream = streamRef.current
    if (!stream) return
    stream.scrollTop += stream.scrollHeight - previousHeight.current
  }, [firstMessageId])

  // A new message does not pull the reader away from earlier ones unless they wrote it.
  useLayoutEffect(() => {
    if (isAtBottom.current || isLastMessageOwn) scrollToBottom()
  }, [lastMessageId, isLastMessageOwn])

  useLayoutEffect(() => {
    previousHeight.current = streamRef.current?.scrollHeight ?? 0
  }, [messages])

  // The booking strip and a growing reply box shrink the stream, which would hide the latest message.
  useEffect(() => {
    const stream = streamRef.current
    if (!stream) return
    const observer = new ResizeObserver(() => {
      if (isAtBottom.current) scrollToBottom()
    })
    observer.observe(stream)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={streamRef}
      onScroll={handleScroll}
      role="log"
      aria-label="Messages"
      tabIndex={0}
      className="relative flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset @3xl/page:p-5"
    >
      {hasEarlier && (
        <Button
          variant="link"
          disabled={isLoadingEarlier}
          onClick={onLoadEarlier}
          className="shrink-0 self-center font-normal"
        >
          {isLoadingEarlier ? "Loading..." : "Show earlier messages"}
        </Button>
      )}
      {messages.length === 0 && (
        <p className="m-auto max-w-70 text-center text-sm leading-[1.3] text-muted-foreground">
          {emptyHint}
        </p>
      )}
      {groupByDay(messages).map(({ day, messages: dayMessages }) => (
        <section key={toIsoDate(day)} className="flex flex-col gap-3">
          <h3 className="text-center text-sm leading-[1.3] font-normal text-muted-foreground">
            {formatLongWeekdayMonthDay(day)}
          </h3>
          {dayMessages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              senderName={message.isOwn ? "You" : contactName}
              delivery={getDeliveryStatus(message, contactLastReadAt)}
            />
          ))}
        </section>
      ))}
    </div>
  )
}
