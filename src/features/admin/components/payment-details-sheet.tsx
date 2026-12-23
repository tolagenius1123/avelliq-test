"use client"

import { CircleCheck, CircleX, CreditCard, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SheetClose } from "@/components/ui/sheet"
import { formatCurrency } from "@/lib/currency"

import { SERVICE_LABELS } from "../lib/filter-professionals"
import { formatPaymentMethod } from "../lib/format"
import type { AdminPayment, PaymentStatus } from "../types"
import { AdminDetailsSheet, SheetDetail, SheetSectionTitle } from "./admin-details-sheet"
import { ActivityRow, AmountRow } from "./sheet-rows"
import { PaymentBadge } from "./status-badges"

const STATUS_SUMMARY: Record<PaymentStatus, string> = {
  paid: "Payment was captured successfully.",
  pending: "The client hasn't finished paying. No funds have been collected.",
  refunded: "The full amount was returned to the client's card.",
  failed: "The payment was never completed. No funds have been collected.",
}

function PaymentDetails({ payment }: { payment: AdminPayment }) {
  const { status, amount, paidAt, refundedAt, failedAt } = payment

  return (
    <div className="flex flex-col gap-7 px-5 py-6 sm:px-7">
      <section className="flex flex-col gap-3.5 rounded-[10px] bg-background p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <p className="text-sm leading-[1.3] text-muted-foreground">Transaction amount · USD</p>
            <p className="font-heading text-[32px] leading-[1.2] font-medium text-primary">
              {formatCurrency(amount)}
            </p>
          </div>
          <PaymentBadge status={status} />
        </div>
        <p className="text-sm leading-[1.3] text-muted-foreground">{STATUS_SUMMARY[status]}</p>
      </section>

      <section className="flex flex-col gap-3">
        <SheetSectionTitle>Amount breakdown</SheetSectionTitle>
        <dl className="flex flex-col divide-y divide-stroke">
          <AmountRow label="Amount captured" amount={paidAt ? amount : 0} />
          <AmountRow label="Amount refunded" amount={refundedAt ? amount : 0} />
        </dl>
      </section>

      <section className="flex flex-col gap-4">
        <SheetSectionTitle>Transaction information</SheetSectionTitle>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SheetDetail label="Client">{payment.client}</SheetDetail>
          <SheetDetail label="Payment method">{formatPaymentMethod(payment.method)}</SheetDetail>
          <SheetDetail label="Booking ID">#{payment.id}</SheetDetail>
          <SheetDetail label="Service">{SERVICE_LABELS[payment.service]}</SheetDetail>
          <SheetDetail label="Professional">{payment.professional}</SheetDetail>
          <SheetDetail label="Stripe payment ID">
            <span className="break-all">{payment.stripePaymentId ?? "None"}</span>
          </SheetDetail>
        </dl>
      </section>

      <section className="flex flex-col gap-3.5">
        <SheetSectionTitle>Payment activity</SheetSectionTitle>
        <ol className="flex flex-col gap-3.5">
          {refundedAt && <ActivityRow icon={RotateCcw} label="Payment refunded" at={refundedAt} />}
          {failedAt && <ActivityRow icon={CircleX} label="Payment not completed" at={failedAt} />}
          {paidAt && <ActivityRow icon={CircleCheck} label="Payment captured" at={paidAt} />}
          <ActivityRow icon={CreditCard} label="Payment initiated" at={payment.createdAt} />
        </ol>
      </section>
    </div>
  )
}

interface PaymentDetailsSheetProps {
  payment: AdminPayment | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PaymentDetailsSheet({ payment, open, onOpenChange }: PaymentDetailsSheetProps) {
  return (
    <AdminDetailsSheet
      title="Payment details"
      subtitle={payment ? `Booking #${payment.id}` : undefined}
      description="Amount, transaction information and activity for this payment"
      open={open && payment !== null}
      onOpenChange={onOpenChange}
      actions={
        <SheetClose
          render={<Button size="pill" className="w-full px-8 text-base sm:ml-auto sm:w-auto" />}
        >
          Done
        </SheetClose>
      }
    >
      {payment && <PaymentDetails payment={payment} />}
    </AdminDetailsSheet>
  )
}
