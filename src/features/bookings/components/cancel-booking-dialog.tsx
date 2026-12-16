"use client"

import { useState } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/currency"
import { formatDateTime } from "@/lib/date"

import { useCancelBooking } from "../hooks/use-cancel-booking"
import type { Booking } from "../types"

function describeRefund({ price, paymentLabel, refundableUntil }: Booking, isRefundable: boolean) {
  if (!refundableUntil) return "You have not been charged for this booking."

  const deadline = formatDateTime(refundableUntil)
  return isRefundable
    ? `You'll get a full refund of ${formatCurrency(price.total)} to ${paymentLabel}. Free cancellation ends ${deadline}.`
    : `Free cancellation ended ${deadline}, so your payment of ${formatCurrency(price.total)} won't be refunded.`
}

export function CancelBookingDialog({ booking, now }: { booking: Booking; now: Date }) {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useCancelBooking()
  const { id, professional, refundableUntil } = booking
  const isRefundable = refundableUntil !== null && now <= refundableUntil

  const handleConfirm = () =>
    mutate({ id, refundExpected: isRefundable }, { onSuccess: () => setOpen(false) })

  return (
    <AlertDialog open={open} onOpenChange={(next) => !isPending && setOpen(next)}>
      <AlertDialogTrigger
        render={<Button variant="outline-primary" size="pill-lg" className="border font-normal" />}
      >
        Cancel booking
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl text-primary">
            Cancel your booking with {professional.shortName}?
          </AlertDialogTitle>
          <AlertDialogDescription>{describeRefund(booking, isRefundable)}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            variant="outline-primary"
            size="pill-sm"
            className="h-11"
            disabled={isPending}
          >
            Keep booking
          </AlertDialogCancel>
          <AlertDialogAction
            size="pill-sm"
            className="h-11"
            disabled={isPending}
            aria-busy={isPending}
            onClick={handleConfirm}
          >
            {isPending ? "Cancelling..." : "Cancel booking"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
