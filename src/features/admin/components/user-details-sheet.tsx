"use client"

import {
  CalendarDays,
  Check,
  CircleCheck,
  Copy,
  Pencil,
  UserRound,
  UserX,
  X,
  type LucideIcon,
} from "lucide-react"
import type { ReactNode } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { FLOATING_SHEET_OVERLAY_CLASS } from "@/features/dashboard/lib/floating-sheet"
import { notifyComingSoon } from "@/lib/coming-soon"
import { formatCurrency } from "@/lib/currency"
import { formatDateTime, formatShortDate } from "@/lib/date"

import type { AdminUser, UserActivity, UserType } from "../types"
import { UserStatusBadge, userTypeLabel } from "./user-badges"

const ACTIVITY_ICONS: Record<UserActivity["kind"], LucideIcon> = {
  booking: CalendarDays,
  verified: CircleCheck,
  created: UserRound,
}

const ACCESS_SUMMARY: Record<UserType, string> = {
  client: "This user can book services and contact professionals.",
  professional: "This user can list services and respond to care requests.",
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">{children}</h3>
  )
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.25 text-sm leading-[1.3]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-ink-strong">{children}</dd>
    </div>
  )
}

async function copyAccountId(accountId: string) {
  try {
    await navigator.clipboard.writeText(accountId)
    toast.success("Account ID copied")
  } catch {
    toast.error("We couldn't copy the account ID.")
  }
}

function UserDetails({ user }: { user: AdminUser }) {
  const { bookings, upcomingBooking } = user
  const summary = [
    { label: "Upcoming", value: String(bookings.upcoming) },
    { label: "Completed", value: String(bookings.completed) },
    { label: "Total spent", value: formatCurrency(bookings.totalSpent).replace(/\.00$/, "") },
  ]

  return (
    <div className="flex flex-col gap-6 px-5 py-6 sm:px-7">
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <p className="min-w-0 flex-1 font-heading text-2xl leading-[1.2] font-medium text-primary">
            {user.name}
          </p>
          <UserStatusBadge status={user.status} />
        </div>
        <div className="flex flex-wrap items-center gap-2.5 text-sm leading-[1.3] text-muted-foreground">
          <span className="text-primary">{userTypeLabel(user.type)}</span>
          <span aria-hidden="true">•</span>
          <span>{user.accountId}</span>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Copy account ID ${user.accountId}`}
            onClick={() => copyAccountId(user.accountId)}
            className="text-ink-strong"
          >
            <Copy aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </section>

      <dl className="grid grid-cols-3 gap-3">
        {summary.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col-reverse gap-1.5 rounded-[8px] bg-background px-4 py-3.5"
          >
            <dt className="text-sm leading-[1.3] text-muted-foreground">{label}</dt>
            <dd className="font-heading text-2xl leading-[1.2] font-medium text-primary">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <section className="flex flex-col gap-4">
        <SectionTitle>Account information</SectionTitle>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-10">
          <div className="sm:col-span-2">
            <Detail label="Email address">
              <span className="flex flex-wrap items-center gap-2">
                <span className="break-all">{user.email}</span>
                {user.isEmailVerified ? (
                  <span className="flex items-center gap-1 text-success">
                    <Check aria-hidden="true" className="size-4" />
                    Verified
                  </span>
                ) : (
                  <span className="text-muted-foreground">Not verified</span>
                )}
              </span>
            </Detail>
          </div>
          <Detail label="Phone number">{user.phone}</Detail>
          <Detail label="Location">{user.location}</Detail>
          <Detail label="Date joined">
            <time dateTime={user.joinedAt.toISOString()}>{formatShortDate(user.joinedAt)}</time>
          </Detail>
          <Detail label="Last active">
            <time dateTime={user.lastActiveAt.toISOString()}>
              {formatDateTime(user.lastActiveAt)}
            </time>
          </Detail>
        </dl>
      </section>

      {upcomingBooking && (
        <section className="flex flex-col gap-3.5">
          <SectionTitle>Upcoming booking</SectionTitle>
          <div className="flex items-center gap-3.5 rounded-[8px] border-[0.5px] border-stroke p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-primary/7 text-primary">
              <CalendarDays aria-hidden="true" strokeWidth={1.5} className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1.25">
              <p className="text-base leading-[1.4] text-ink-strong">{upcomingBooking.service}</p>
              <time
                dateTime={upcomingBooking.startsAt.toISOString()}
                className="text-sm leading-[1.3] text-muted-foreground"
              >
                {formatDateTime(upcomingBooking.startsAt)}
              </time>
            </div>
            <p className="text-sm text-success">Confirmed</p>
          </div>
        </section>
      )}

      <section className="flex flex-col gap-3.5">
        <SectionTitle>Recent activity</SectionTitle>
        <ol className="flex flex-col gap-3.5">
          {user.activity.map(({ id, kind, label, at }) => {
            const Icon = ACTIVITY_ICONS[kind]
            return (
              <li key={id} className="flex items-center gap-3 text-sm leading-[1.3]">
                <span className="flex size-8.5 shrink-0 items-center justify-center rounded-full bg-primary/7 text-ink-strong">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
                </span>
                <p className="min-w-0 flex-1 text-ink-strong">{label}</p>
                <time dateTime={at.toISOString()} className="shrink-0 text-muted-foreground">
                  {formatDateTime(at)}
                </time>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="flex flex-col gap-2 rounded-[8px] bg-background p-4 text-sm leading-[1.3] text-muted-foreground">
        <SectionTitle>Account access</SectionTitle>
        <p>{ACCESS_SUMMARY[user.type]}</p>
        <p>Suspension blocks access but keeps account history.</p>
      </section>
    </div>
  )
}

interface UserDetailsSheetProps {
  user: AdminUser | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UserDetailsSheet({ user, open, onOpenChange }: UserDetailsSheetProps) {
  const isSuspended = user?.status === "suspended"

  return (
    <Sheet open={open && user !== null} onOpenChange={onOpenChange}>
      <SheetContent
        showCloseButton={false}
        overlayClassName={FLOATING_SHEET_OVERLAY_CLASS}
        className="gap-0 shadow-[0px_4px_8px_0px_rgba(142,141,208,0.16)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-150"
      >
        <SheetHeader className="h-22 shrink-0 flex-row items-center justify-between border-b border-stroke pr-6 pl-5 sm:pl-7">
          <SheetTitle className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            User details
          </SheetTitle>
          <SheetDescription className="sr-only">
            Account, bookings and recent activity for {user?.name}
          </SheetDescription>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Close user details"
                className="rounded-full bg-background text-ink-strong"
              />
            }
          >
            <X aria-hidden="true" className="size-5" />
          </SheetClose>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {user && <UserDetails user={user} />}
        </div>

        <SheetFooter className="h-22 shrink-0 flex-row gap-3 border-t border-stroke px-5 py-5 sm:px-7">
          <Button
            variant="outline-primary"
            size="pill"
            onClick={notifyComingSoon}
            className="h-auto flex-1 px-4 py-3.5 text-base"
          >
            <UserX aria-hidden="true" className="size-4" />
            {isSuspended ? "Reactivate user" : "Suspend user"}
          </Button>
          <Button
            size="pill"
            onClick={notifyComingSoon}
            className="h-auto flex-1 px-4 py-3.5 text-base"
          >
            <Pencil aria-hidden="true" className="size-4" />
            Edit user
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
