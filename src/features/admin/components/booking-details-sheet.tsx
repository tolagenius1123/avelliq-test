"use client"

import { CalendarCheck, CreditCard, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SheetClose } from "@/components/ui/sheet"
import { formatCurrency } from "@/lib/currency"
import { formatHours } from "@/lib/date"

import { useAdminBooking } from "../hooks/use-admin-queries"
import { SERVICE_LABELS } from "../lib/filter-professionals"
import { isCancellable } from "../lib/filter-records"
import { formatPaymentMethod } from "../lib/format"
import type { AdminBooking, AdminBookingDetail } from "../types"
import {
  AdminDetailsSheet,
  SheetDetail,
  SheetQueryContent,
  SheetSectionTitle,
} from "./admin-details-sheet"
import { CentralTime } from "./central-time"
import { ActivityRow, AmountRow } from "./sheet-rows"
import { BookingBadge } from "./status-badges"

function describePayment({ status, paidAt, refundedAt }: AdminBookingDetail) {
  if (!paidAt) return "The payment didn't go through, so nothing was charged."
  if (refundedAt) return "The full amount was returned to the client's card."
  if (status === "cancelled") return "Cancelled without a refund, so the payment was kept."
  return "Paid in full by card."
}

function BookingDetails({ booking }: { booking: AdminBookingDetail }) {
  const { status, amount, hours, hourlyRate, paidAt, refundedAt } = booking

  return (
    <div className="flex flex-col gap-7 px-5 py-6 sm:px-7">
      <section className="flex flex-col gap-3.5 rounded-[10px] bg-background p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <p className="text-sm leading-[1.3] text-muted-foreground">Booking total · USD</p>
            <p className="font-heading text-[32px] leading-[1.2] font-medium text-primary">
              {formatCurrency(amount)}
            </p>
          </div>
          <BookingBadge status={status} />
        </div>
        <p className="text-sm leading-[1.3] text-muted-foreground">{describePayment(booking)}</p>
      </section>

      <section className="flex flex-col gap-4">
        <SheetSectionTitle>Booking information</SheetSectionTitle>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SheetDetail label="Client">{booking.client}</SheetDetail>
          <SheetDetail label="Professional">{booking.professional}</SheetDetail>
          <SheetDetail label="Service">{SERVICE_LABELS[booking.service]}</SheetDetail>
          <SheetDetail label="Care type">{booking.serviceDetail || "Not specified"}</SheetDetail>
          <SheetDetail label="Starts">
            <CentralTime date={booking.startsAt} show="date-time" />
          </SheetDetail>
          <SheetDetail label="Ends">
            <CentralTime date={booking.endsAt} show="date-time" />
          </SheetDetail>
          <SheetDetail label="Location">{booking.location}</SheetDetail>
          <SheetDetail label="Payment method">
            {formatPaymentMethod(booking.paymentMethod)}
          </SheetDetail>
        </dl>
      </section>

      <section className="flex flex-col gap-3">
        <SheetSectionTitle>Price breakdown</SheetSectionTitle>
        <dl className="flex flex-col divide-y divide-stroke">
          <AmountRow
            label={`Care (${formatHours(hours)} at ${formatCurrency(hourlyRate)}/hr)`}
            amount={booking.careAmount}
          />
          <AmountRow label="Service fee" amount={booking.serviceFee} />
          <AmountRow label="Total" amount={amount} />
        </dl>
      </section>

      <section className="flex flex-col gap-3.5">
        <SheetSectionTitle>Booking activity</SheetSectionTitle>
        <ol className="flex flex-col gap-3.5">
          {refundedAt && <ActivityRow icon={RotateCcw} label="Payment refunded" at={refundedAt} />}
          {paidAt && <ActivityRow icon={CreditCard} label="Payment received" at={paidAt} />}
          <ActivityRow icon={CalendarCheck} label="Booking placed" at={booking.bookedAt} />
        </ol>
      </section>
    </div>
  )
}

interface BookingDetailsSheetProps {
  booking: AdminBooking | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onCancel: (booking: AdminBooking) => void
}

export function BookingDetailsSheet({
  booking,
  open,
  onOpenChange,
  onCancel,
}: BookingDetailsSheetProps) {
  const detail = useAdminBooking(open ? booking?.id : undefined)

  return (
    <AdminDetailsSheet
      title="Booking details"
      subtitle={booking ? `#${booking.id}` : undefined}
      description="People, schedule, price and activity for this booking"
      open={open && booking !== null}
      onOpenChange={onOpenChange}
      actions={
        <>
          {booking && isCancellable(booking) && (
            <Button
              variant="outline-primary"
              size="pill"
              onClick={() => onCancel(booking)}
              className="flex-1 px-8 text-base sm:flex-none"
            >
              Cancel booking
            </Button>
          )}
          <SheetClose
            render={
              <Button size="pill" className="flex-1 px-8 text-base sm:ml-auto sm:flex-none" />
            }
          >
            Done
          </SheetClose>
        </>
      }
    >
      <SheetQueryContent
        data={detail.data}
        isError={detail.isError}
        onRetry={() => void detail.refetch()}
      >
        {(loaded) => <BookingDetails booking={loaded} />}
      </SheetQueryContent>
    </AdminDetailsSheet>
  )
}
