"use client"

import { useAdminUser, useSetSuspension } from "../hooks/use-admin-queries"
import type { SuspensionTarget } from "../types"
import { ConfirmDialog } from "./confirm-dialog"

/** Suspending leaves bookings alone, so the admin is told what is still in the diary. */
function UpcomingBookingsNote({ target }: { target: SuspensionTarget }) {
  const { data, isError } = useAdminUser(target.id)

  if (isError) {
    return <p>We couldn&apos;t check for upcoming bookings. Any they have will stay in place.</p>
  }
  if (!data) return <p>Checking for upcoming bookings...</p>

  const { upcoming } = data.bookings
  if (upcoming === 0) return <p>They have no upcoming bookings.</p>
  return (
    <p>
      {upcoming === 1
        ? "Their 1 upcoming booking stays in place."
        : `Their ${upcoming} upcoming bookings stay in place.`}{" "}
      You can cancel {upcoming === 1 ? "it" : "them"} from the Bookings page.
    </p>
  )
}

interface SuspensionDialogProps {
  target: SuspensionTarget | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SuspensionDialog({ target, open, onOpenChange }: SuspensionDialogProps) {
  const { mutate, isPending } = useSetSuspension()
  if (!target) return null

  const { name, type, isSuspended } = target
  const confirm = () =>
    mutate({ target, suspended: !isSuspended }, { onSuccess: () => onOpenChange(false) })

  if (isSuspended) {
    return (
      <ConfirmDialog
        open={open}
        onOpenChange={onOpenChange}
        title={`Reactivate ${name}?`}
        description={
          type === "professional"
            ? "They can sign in again, and clients can find them if their profile is approved and complete."
            : "They can sign in and book care again."
        }
        confirmLabel="Reactivate"
        pendingLabel="Reactivating..."
        isPending={isPending}
        onConfirm={confirm}
      />
    )
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Suspend ${name}?`}
      description={
        type === "professional"
          ? "They'll be signed out and can't sign in, and clients won't find them in Find Care. You can reactivate them at any time."
          : "They'll be signed out and can't sign in or book care. You can reactivate them at any time."
      }
      confirmLabel="Suspend"
      pendingLabel="Suspending..."
      isPending={isPending}
      onConfirm={confirm}
    >
      <div className="rounded-[8px] bg-background p-4 text-sm leading-[1.4] text-ink-strong">
        <UpcomingBookingsNote target={target} />
      </div>
    </ConfirmDialog>
  )
}
