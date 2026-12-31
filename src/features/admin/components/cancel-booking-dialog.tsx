"use client"

import { useState } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { formatCurrency } from "@/lib/currency"

import { useAdminBooking, useCancelAdminBooking } from "../hooks/use-admin-queries"
import type { AdminBooking } from "../types"
import { ConfirmDialog } from "./confirm-dialog"

interface CancelBookingDialogProps {
  booking: AdminBooking | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CancelBookingDialog({ booking, open, onOpenChange }: CancelBookingDialogProps) {
  const [wantsRefund, setWantsRefund] = useState(true)
  const { mutate, isPending } = useCancelAdminBooking()
  const { data: detail, isError } = useAdminBooking(open ? booking?.id : undefined)
  if (!booking) return null

  const { id, client, professional, status } = booking
  const isPaid = Boolean(detail?.paidAt)
  const refund = isPaid && wantsRefund

  /** Every booking starts from a refund, so one is never skipped because of an earlier choice. */
  const changeOpen = (next: boolean) => {
    if (!next) setWantsRefund(true)
    onOpenChange(next)
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={changeOpen}
      title={`Cancel booking #${id}?`}
      description={`${client} and ${professional} will both be notified. This can't be undone.${
        status === "in-progress" ? " The care has already started." : ""
      }`}
      cancelLabel="Keep booking"
      confirmLabel={refund ? "Cancel and refund" : "Cancel booking"}
      pendingLabel="Cancelling..."
      isPending={isPending}
      isDisabled={!detail}
      onConfirm={() => mutate({ id, refund }, { onSuccess: () => changeOpen(false) })}
    >
      <div className="rounded-[8px] bg-background p-4 text-sm leading-[1.4] text-ink-strong">
        {!detail ? (
          <p>
            {isError
              ? "We couldn't check the payment for this booking. Close this and try again."
              : "Checking the payment..."}
          </p>
        ) : !isPaid ? (
          <p>The client hasn&apos;t been charged, so there is nothing to refund.</p>
        ) : (
          <label className="flex items-start gap-3">
            <Checkbox
              checked={wantsRefund}
              onCheckedChange={setWantsRefund}
              disabled={isPending}
              className="mt-0.5 bg-white"
            />
            <span className="flex flex-col gap-1">
              Refund {formatCurrency(detail.amount)} to {client}
              <span className="text-muted-foreground">
                {wantsRefund
                  ? "The full amount goes back to their card, and the professional earns nothing."
                  : "The payment is kept, and the professional still earns their share."}
              </span>
            </span>
          </label>
        )}
      </div>
    </ConfirmDialog>
  )
}
