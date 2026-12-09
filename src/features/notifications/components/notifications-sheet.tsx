"use client"

import { X } from "lucide-react"
import { useState } from "react"

import { FilterPills } from "@/components/filter-pills"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  FLOATING_SHEET_CLASS,
  FLOATING_SHEET_OVERLAY_CLASS,
} from "@/features/dashboard/lib/floating-sheet"
import { useNow } from "@/hooks/use-now"
import { getApiErrorMessage } from "@/lib/api/api-client"
import { cn } from "@/lib/utils"

import { NOTIFICATION_FILTERS } from "../data/categories"
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "../hooks/use-notifications"
import type { AppNotification, NotificationFilter, NotificationList } from "../types"
import { NotificationCard } from "./notification-card"

const LOAD_ERROR_MESSAGE = "We couldn't load your notifications. Please try again."
const SKELETON_COUNT = 3

function filterLabel(label: string, unread: number) {
  return unread > 0 ? `${label} (${unread})` : label
}

function filterOptions(list: NotificationList | undefined) {
  return NOTIFICATION_FILTERS.map(({ value, label }) => ({
    value,
    label: filterLabel(
      label,
      value === "ALL" ? (list?.unreadCount ?? 0) : (list?.unreadByCategory[value] ?? 0)
    ),
  }))
}

function NotificationsMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-12 text-center text-sm text-ink-body">
      {children}
    </div>
  )
}

interface NotificationsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NotificationsSheet({ open, onOpenChange }: NotificationsSheetProps) {
  const [filter, setFilter] = useState<NotificationFilter>("ALL")
  const now = useNow()
  const { data, error, isPending, refetch, isRefetching } = useNotifications()
  const { mutate: markRead } = useMarkNotificationRead()
  const { mutate: markAllRead } = useMarkAllNotificationsRead()

  const visible = data?.items.filter((item) => filter === "ALL" || item.category === filter) ?? []
  const activeNoun = NOTIFICATION_FILTERS.find(({ value }) => value === filter)?.noun

  const openNotification = (notification: AppNotification) => {
    if (!notification.isRead) markRead(notification.id)
    if (notification.href) onOpenChange(false)
  }

  let body: React.ReactNode
  if (isPending) {
    body = (
      <ul aria-busy="true" className="flex flex-col gap-2.5 px-4 sm:px-6">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={index}>
            <Skeleton className="h-29 rounded-[12px]" />
          </li>
        ))}
        <span className="sr-only" role="status">
          Loading notifications
        </span>
      </ul>
    )
  } else if (error && !data) {
    body = (
      <NotificationsMessage>
        <p>{getApiErrorMessage(error, LOAD_ERROR_MESSAGE)}</p>
        <Button size="pill" disabled={isRefetching} onClick={() => refetch()}>
          Try again
        </Button>
      </NotificationsMessage>
    )
  } else if (visible.length === 0) {
    body = (
      <NotificationsMessage>
        <p className="font-heading text-lg text-ink-strong">You&apos;re all caught up</p>
        <p>
          {filter === "ALL"
            ? "Updates about your bookings, payments and account will appear here."
            : `You have no ${activeNoun} notifications yet.`}
        </p>
      </NotificationsMessage>
    )
  } else {
    body = (
      <ul className="flex flex-col gap-2.5 px-4 pb-6 sm:px-6">
        {visible.map((notification) => (
          <li key={notification.id}>
            <NotificationCard notification={notification} now={now} onOpen={openNotification} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        showCloseButton={false}
        overlayClassName={FLOATING_SHEET_OVERLAY_CLASS}
        className={cn(
          FLOATING_SHEET_CLASS,
          "data-[side=right]:sm:top-20 data-[side=right]:sm:max-w-120"
        )}
      >
        <SheetHeader className="flex-row items-center gap-2 px-4 py-4 sm:px-6">
          <SheetTitle className="flex-1 font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            Notifications
          </SheetTitle>
          <SheetDescription className="sr-only">
            Updates about your bookings, payments and account
          </SheetDescription>
          {(data?.unreadCount ?? 0) > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => markAllRead()}
              className="text-sm font-normal text-primary"
            >
              Mark all as read
            </Button>
          )}
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Close notifications"
                className="-mr-2 text-ink-strong"
              />
            }
          >
            <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </SheetClose>
        </SheetHeader>

        <FilterPills
          label="Filter notifications"
          options={filterOptions(data)}
          value={filter}
          onChange={setFilter}
          className="shrink-0 px-4 pb-6 sm:px-6"
          pillClassName="h-8.5 px-3 text-sm font-medium"
        />

        <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain">{body}</div>
      </SheetContent>
    </Sheet>
  )
}
