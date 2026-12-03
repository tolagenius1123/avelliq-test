import type { ReactNode } from "react"

import { Skeleton } from "@/components/ui/skeleton"

import { MessageStream, type MessageStreamProps } from "./message-stream"
import { ReplyComposer } from "./reply-composer"

interface ConversationPaneProps extends MessageStreamProps {
  conversationId: string
  header: ReactNode
  bookingStrip?: ReactNode
  context: ReactNode
  onSend: (text: string) => void
}

export function ConversationPane({
  conversationId,
  header,
  bookingStrip,
  context,
  onSend,
  ...stream
}: ConversationPaneProps) {
  return (
    <>
      <section
        aria-label={`Conversation with ${stream.contactName}`}
        className="flex h-[calc(100svh-10.5rem)] min-h-105 min-w-0 flex-col overflow-hidden rounded-[16px] bg-white @3xl/page:h-full @3xl/page:min-h-0"
      >
        {header}
        {bookingStrip}
        <MessageStream {...stream} />
        <ReplyComposer key={conversationId} recipient={stream.contactName} onSend={onSend} />
      </section>
      {context}
    </>
  )
}

export function ConversationPaneSkeleton() {
  return (
    <>
      <Skeleton className="h-150 rounded-[16px] bg-white @3xl/page:h-full" />
      <Skeleton className="hidden rounded-[16px] bg-white @5xl/page:block" />
    </>
  )
}
