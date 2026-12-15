"use client"

import { Activity, CreditCard, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SheetClose } from "@/components/ui/sheet"
import { formatCurrency } from "@/lib/currency"

import { SERVICE_LABELS } from "../lib/filter-professionals"
import { formatCard } from "../lib/format"
import type { AdminPayment, PaymentStatus } from "../types"
import { AdminDetailsSheet, SheetDetail, SheetSectionTitle } from "./admin-details-sheet"
import { CentralTime } from "./central-time"
import { PaymentBadge } from "./status-badges"

const STATUS_COPY: Record<PaymentStatus, { summary: string; event: string }> = {
  paid: { summary: "Payment was captured successfully.", event: "Payment captured" },
  pending: {
    summary: "Payment is awaiting capture. No funds have been collected.",
    event: "Awaiting capture",
  },
  refunded: {
    summary: "The full amount was returned to the client's card.",
    event: "Payment refunded",
  },
  failed: {
    summary: "The card was declined. No funds have been collected.",
    event: "Payment failed",
  },
}

function AmountRow({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-sm leading-[1.3] text-muted-foreground">{label}</dt>
      <dd className="text-base leading-[1.4] text-ink-strong tabular-nums">
        {formatCurrency(amount)}
      </dd>
    </div>
  )
}

function ActivityRow({ icon: Icon, label, at }: { icon: LucideIcon; label: string; at: Date }) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/7 text-ink-strong">
        <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-base leading-[1.4] text-ink-strong">{label}</p>
        <CentralTime
          date={at}
          show="date-time"
          className="text-sm leading-[1.3] text-muted-foreground"
        />
      </div>
    </li>
  )
}

function PaymentDetails({ payment }: { payment: AdminPayment }) {
  const { status, amount } = payment
  const { summary, event } = STATUS_COPY[status]
  const wasCaptured = status === "paid" || status === "refunded"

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
        <p className="text-sm leading-[1.3] text-muted-foreground">{summary}</p>
      </section>

      <section className="flex flex-col gap-3">
        <SheetSectionTitle>Amount breakdown</SheetSectionTitle>
        <dl className="flex flex-col divide-y divide-stroke">
          <AmountRow label="Amount captured" amount={wasCaptured ? amount : 0} />
          <AmountRow label="Amount refunded" amount={status === "refunded" ? amount : 0} />
        </dl>
      </section>

      <section className="flex flex-col gap-4">
        <SheetSectionTitle>Transaction information</SheetSectionTitle>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SheetDetail label="Client">{payment.client}</SheetDetail>
          <SheetDetail label="Payment method">{formatCard(payment.card)}</SheetDetail>
          <SheetDetail label="Booking ID">{payment.bookingId}</SheetDetail>
          <SheetDetail label="Service">{SERVICE_LABELS[payment.service]}</SheetDetail>
          <SheetDetail label="Professional">{payment.professional}</SheetDetail>
          <SheetDetail label="Last updated">
            <CentralTime date={payment.updatedAt} show="date-time" />
          </SheetDetail>
        </dl>
      </section>

      <section className="flex flex-col gap-3.5">
        <SheetSectionTitle>Payment activity</SheetSectionTitle>
        <ol className="flex flex-col gap-3.5">
          <ActivityRow icon={Activity} label={event} at={payment.updatedAt} />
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
      subtitle={payment?.id}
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
