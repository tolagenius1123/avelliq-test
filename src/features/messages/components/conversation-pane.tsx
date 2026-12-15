"use client"

import { CloudOff, MessageSquareMore, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { EmptyResults } from "@/components/shared/empty-results"
import { Skeleton } from "@/components/ui/skeleton"

import { useConversations } from "../hooks/use-conversations"
import { useMarkRead } from "../hooks/use-mark-read"
import { useMessages, useSendMessage } from "../hooks/use-messages"
import type { Conversation } from "../types"
import { MessageStream } from "./message-stream"
import { ReplyComposer } from "./reply-composer"
import { useSelectedConversation } from "./selected-conversation"

const LOAD_ERROR = {
  icon: CloudOff,
  title: "We couldn't load your messages",
  description: "Check your connection and try again.",
  actionLabel: "Try again",
}

interface ConversationPaneProps {
  conversation: Conversation
  header: ReactNode
  bookingStrip?: ReactNode
  context: ReactNode
  emptyHint: string
}

export function ConversationPane({
  conversation,
  header,
  bookingStrip,
  context,
  emptyHint,
}: ConversationPaneProps) {
  const { id, contact, contactLastReadAt, unreadCount, canMessage } = conversation
  const { isOpen, open } = useSelectedConversation()
  const { messages, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } =
    useMessages(id)
  const { mutateAsync: send } = useSendMessage(id)
  useMarkRead(id, isOpen && unreadCount > 0)

  const handleSend = (text: string) =>
    send({ id: crypto.randomUUID(), isOwn: true, sentAt: new Date(), text, isSending: true })

  const renderMessages = () => {
    if (messages) {
      return (
        <MessageStream
          key={`messages-${id}`}
          messages={messages}
          contactName={contact.name}
          contactLastReadAt={contactLastReadAt}
          emptyHint={emptyHint}
          hasEarlier={hasNextPage}
          isLoadingEarlier={isFetchingNextPage}
          onLoadEarlier={() => void fetchNextPage()}
        />
      )
    }
    return (
      <div className="flex min-h-0 flex-1 flex-col justify-center p-4 @3xl/page:p-5">
        {isError ? (
          <EmptyResults {...LOAD_ERROR} onReset={() => void refetch()} />
        ) : (
          <Skeleton aria-label="Loading messages" className="flex-1 rounded-[12px]" />
        )}
      </div>
    )
  }

  return (
    <>
      <section
        aria-label={`Conversation with ${contact.name}`}
        onFocusCapture={() => open(id)}
        className="flex h-[calc(100svh-10.5rem)] min-h-105 min-w-0 flex-col overflow-hidden rounded-[16px] bg-white @3xl/page:h-full @3xl/page:min-h-0"
      >
        {header}
        {bookingStrip}
        {renderMessages()}
        {canMessage ? (
          <ReplyComposer key={`reply-${id}`} recipient={contact.name} onSend={handleSend} />
        ) : (
          <p className="shrink-0 border-t-[0.5px] border-stroke p-4 text-center text-sm leading-[1.3] text-muted-foreground">
            You can reply once you have a booking with {contact.shortName} again.
          </p>
        )}
      </section>
      {context}
    </>
  )
}

function ConversationPaneSkeleton() {
  return (
    <>
      <Skeleton className="h-150 rounded-[16px] bg-white @3xl/page:h-full" />
      <Skeleton className="hidden rounded-[16px] bg-white @5xl/page:block" />
    </>
  )
}

interface NoConversationProps {
  title: string
  description: string
  icon?: LucideIcon
  action?: ReactNode
}

export function NoConversation({
  title,
  description,
  icon: Icon = MessageSquareMore,
  action,
}: NoConversationProps) {
  return (
    <section className="flex min-h-105 flex-col items-center justify-center gap-4 rounded-[16px] bg-white px-5 py-14 text-center @3xl/page:h-full @3xl/page:min-h-0 @5xl/page:col-span-2">
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 text-primary" />
      <div className="flex max-w-80 flex-col gap-2">
        <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">{title}</h2>
        <p className="text-sm leading-[1.3] text-muted-foreground">{description}</p>
      </div>
      {action}
    </section>
  )
}

interface SelectedConversationPaneProps {
  children: (conversation: Conversation) => ReactNode
  /** Shown when there is no conversation with the selected contact, or none at all. */
  renderMissing: (contactId?: string) => ReactNode
}

/** Resolves the selected conversation, so each side only describes how it is presented. */
export function SelectedConversationPane({
  children,
  renderMissing,
}: SelectedConversationPaneProps) {
  const { id } = useSelectedConversation()
  const { conversations, isError, isFetching, refetch } = useConversations()
  const conversation = conversations?.find((candidate) => candidate.id === id)

  if (conversation) return children(conversation)
  // A contact booked moments ago may only be in the list that is still loading.
  if (isFetching) return <ConversationPaneSkeleton />
  if (isError) {
    return (
      <div className="@5xl/page:col-span-2">
        <EmptyResults {...LOAD_ERROR} onReset={() => void refetch()} />
      </div>
    )
  }
  return renderMissing(id)
}
