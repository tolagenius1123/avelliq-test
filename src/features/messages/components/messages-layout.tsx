"use client"

import { useSelectedLayoutSegment } from "next/navigation"
import { useMemo, useState, type ReactNode } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { useNow } from "@/hooks/use-now"
import { cn } from "@/lib/utils"

import { useConversationEvents } from "../hooks/use-conversation-events"
import { useConversations } from "../hooks/use-conversations"
import { Inbox } from "./inbox"
import { NewMessageDialog } from "./new-message-dialog"
import { SelectedConversationProvider } from "./selected-conversation"

const PANE_HEIGHT_CLASS =
  "@3xl/page:h-[calc(100svh-15.5rem)] @3xl/page:max-h-220 @3xl/page:min-h-130"

interface MessagesLayoutProps {
  hrefFor: (contactId: string) => string
  /** The kind of contact, such as "professional", used in the copy. */
  noun: string
  noContactsMessage: string
  children: ReactNode
}

/** Inbox beside the open conversation, or one of them at a time on narrow screens. */
export function MessagesLayout({
  hrefFor,
  noun,
  noContactsMessage,
  children,
}: MessagesLayoutProps) {
  const now = useNow()
  const { conversations, isError } = useConversations()
  useConversationEvents()

  const routeId = useSelectedLayoutSegment()
  const [openedId, setOpenedId] = useState<string>()
  const latestId = conversations?.find(({ isArchived }) => !isArchived)?.id
  const selectedId = routeId ?? openedId ?? latestId
  const isOpen = routeId !== null || openedId !== undefined
  const selection = useMemo(
    () => ({
      id: selectedId,
      isOpen,
      open: (id: string) => {
        if (routeId === null) setOpenedId(id)
      },
    }),
    [selectedId, isOpen, routeId]
  )

  const hasSelection = routeId !== null
  const inboxConversations = conversations ?? (isError ? [] : null)

  return (
    <SelectedConversationProvider value={selection}>
      <div className={cn("@container", hasSelection && "hidden @3xl/page:block")}>
        <DashboardPageHeader
          title="Messages"
          description="A little conversation. Better care."
          action={
            <NewMessageDialog
              recipients={
                conversations
                  ?.filter(({ canMessage }) => canMessage)
                  .map(({ contact }) => contact) ?? []
              }
              hrefFor={hrefFor}
              noun={noun}
              emptyMessage={noContactsMessage}
            />
          }
        />
      </div>
      <div
        className={cn(
          "grid grid-cols-1 gap-4 @3xl/page:grid-cols-[280px_minmax(0,1fr)] @5xl/page:grid-cols-[296px_minmax(0,1fr)_264px]",
          PANE_HEIGHT_CLASS
        )}
      >
        <div className={cn("min-h-0 min-w-0", hasSelection && "hidden @3xl/page:block")}>
          {now && inboxConversations ? (
            <Inbox
              conversations={inboxConversations}
              now={now}
              hrefFor={hrefFor}
              selectedId={selectedId}
            />
          ) : (
            <Skeleton className="h-100 rounded-[16px] bg-white @3xl/page:h-full" />
          )}
        </div>
        <div
          className={cn(
            "min-h-0 min-w-0 grid-cols-subgrid @3xl/page:contents",
            !hasSelection && "hidden"
          )}
        >
          {children}
        </div>
      </div>
    </SelectedConversationProvider>
  )
}
