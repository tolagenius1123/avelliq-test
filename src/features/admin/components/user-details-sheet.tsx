"use client"

import {
  CalendarDays,
  Check,
  CircleCheck,
  Copy,
  Pencil,
  UserCheck,
  UserRound,
  UserX,
  type LucideIcon,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { notifyComingSoon } from "@/lib/coming-soon"
import { formatCurrency } from "@/lib/currency"
import { formatDateTime, formatShortDate } from "@/lib/date"

import { useAdminUser } from "../hooks/use-admin-queries"
import type { AdminUser, AdminUserDetail, UserActivity, UserType } from "../types"
import {
  AdminDetailsSheet,
  SHEET_ACTION_CLASS,
  SheetDetail,
  SheetQueryContent,
  SheetSectionTitle,
} from "./admin-details-sheet"
import { UserStatusBadge, userTypeLabel } from "./user-badges"

const ACTIVITY_ICONS: Record<UserActivity["kind"], LucideIcon> = {
  booking: CalendarDays,
  verified: CircleCheck,
  created: UserRound,
  suspended: UserX,
}

const TOTAL_LABELS: Record<UserType, string> = {
  client: "Total spent",
  professional: "Total earned",
}

const ACCESS_SUMMARY: Record<UserType, string> = {
  client: "This user can book services and contact professionals.",
  professional: "This user can list services and respond to care requests.",
}

async function copyAccountId(accountId: string) {
  try {
    await navigator.clipboard.writeText(accountId)
    toast.success("Account ID copied")
  } catch {
    toast.error("We couldn't copy the account ID.")
  }
}

function UserDetails({ user }: { user: AdminUserDetail }) {
  const { bookings, upcomingBooking } = user
  const summary = [
    { label: "Upcoming", value: String(bookings.upcoming) },
    { label: "Completed", value: String(bookings.completed) },
    {
      label: TOTAL_LABELS[user.type],
      value: formatCurrency(bookings.totalCents / 100).replace(/\.00$/, ""),
    },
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
        <SheetSectionTitle>Account information</SheetSectionTitle>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-10">
          <div className="sm:col-span-2">
            <SheetDetail label="Email address">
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
            </SheetDetail>
          </div>
          <SheetDetail label="Phone number">{user.phone || "Not provided"}</SheetDetail>
          <SheetDetail label="Location">{user.location || "Not provided"}</SheetDetail>
          <SheetDetail label="Date joined">
            <time dateTime={user.joinedAt.toISOString()}>{formatShortDate(user.joinedAt)}</time>
          </SheetDetail>
          <SheetDetail label="Last active">
            {user.lastActiveAt ? (
              <time dateTime={user.lastActiveAt.toISOString()}>
                {formatDateTime(user.lastActiveAt)}
              </time>
            ) : (
              "Never signed in"
            )}
          </SheetDetail>
        </dl>
      </section>

      {upcomingBooking && (
        <section className="flex flex-col gap-3.5">
          <SheetSectionTitle>Upcoming booking</SheetSectionTitle>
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
        <SheetSectionTitle>Recent activity</SheetSectionTitle>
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
        <SheetSectionTitle>Account access</SheetSectionTitle>
        {user.status === "suspended" ? (
          <p>This user can&apos;t sign in until you reactivate the account.</p>
        ) : (
          <>
            <p>{ACCESS_SUMMARY[user.type]}</p>
            <p>Suspension blocks access but keeps account history.</p>
          </>
        )}
      </section>
    </div>
  )
}

interface UserDetailsSheetProps {
  user: AdminUser | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onToggleSuspension: (user: AdminUser) => void
}

export function UserDetailsSheet({
  user,
  open,
  onOpenChange,
  onToggleSuspension,
}: UserDetailsSheetProps) {
  const isSuspended = user?.status === "suspended"
  const detail = useAdminUser(open ? user?.id : undefined)

  return (
    <AdminDetailsSheet
      title="User details"
      description={`Account, bookings and recent activity for ${user?.name ?? "this user"}`}
      open={open && user !== null}
      onOpenChange={onOpenChange}
      actions={
        <>
          <Button
            variant="outline-primary"
            size="pill"
            onClick={() => user && onToggleSuspension(user)}
            className={SHEET_ACTION_CLASS}
          >
            {isSuspended ? (
              <UserCheck aria-hidden="true" className="size-4" />
            ) : (
              <UserX aria-hidden="true" className="size-4" />
            )}
            {isSuspended ? "Reactivate user" : "Suspend user"}
          </Button>
          <Button size="pill" onClick={notifyComingSoon} className={SHEET_ACTION_CLASS}>
            <Pencil aria-hidden="true" className="size-4" />
            Edit user
          </Button>
        </>
      }
    >
      <SheetQueryContent
        data={detail.data}
        isError={detail.isError}
        onRetry={() => void detail.refetch()}
      >
        {(loaded) => <UserDetails user={loaded} />}
      </SheetQueryContent>
    </AdminDetailsSheet>
  )
}
