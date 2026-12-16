"use client"

import { EllipsisVertical, FileText } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { bookingDetailsHref } from "@/features/bookings/lib/routes"
import { formatCurrency } from "@/lib/currency"
import { formatShortDate, formatTime } from "@/lib/date"

import type { Payment } from "../types"
import { PaymentMethod, PaymentStatusBadge, describeService } from "./payment-parts"

interface PaymentsTableProps {
  payments: Payment[]
  onViewReceipt: (payment: Payment) => void
}

function ViewReceiptButton({
  payment,
  onViewReceipt,
}: { payment: Payment } & Pick<PaymentsTableProps, "onViewReceipt">) {
  return (
    <Button
      variant="link"
      onClick={() => onViewReceipt(payment)}
      aria-label={`View receipt for ${payment.service} on ${formatShortDate(payment.paidAt)}`}
      className="h-auto gap-1.5 p-0 font-normal text-ink-strong"
    >
      <FileText aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
      View receipt
    </Button>
  )
}

function PaymentActions({ payment }: { payment: Payment }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`More actions for payment ${payment.id}`}
            className="text-ink-strong"
          />
        }
      >
        <EllipsisVertical aria-hidden="true" strokeWidth={1.5} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem render={<Link href={bookingDetailsHref(payment.id)} />}>
          View booking
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function TwoLine({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <span className="flex flex-col gap-1">
      <span className="text-ink-strong">{primary}</span>
      <span className="text-xs text-muted-foreground">{secondary}</span>
    </span>
  )
}

export function PaymentsTable({ payments, onViewReceipt }: PaymentsTableProps) {
  return (
    <>
      <ul className="flex flex-col divide-y divide-stroke/50 @4xl/page:hidden">
        {payments.map((payment) => (
          <li key={payment.id} className="flex flex-col gap-3 py-4 text-sm first:pt-0">
            <div className="flex items-start justify-between gap-3">
              <TwoLine primary={payment.service} secondary={describeService(payment)} />
              <p className="shrink-0 font-medium text-ink-strong">
                {formatCurrency(payment.amount)}
              </p>
            </div>
            <p className="text-muted-foreground">
              {payment.professional.name} ·{" "}
              <time dateTime={payment.paidAt.toISOString()}>
                {formatShortDate(payment.paidAt)}, {formatTime(payment.paidAt)}
              </time>
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-3">
                <PaymentMethod label={payment.method} />
                <PaymentStatusBadge refundedAt={payment.refundedAt} />
              </span>
              <span className="flex items-center gap-2">
                <ViewReceiptButton payment={payment} onViewReceipt={onViewReceipt} />
                <PaymentActions payment={payment} />
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden @4xl/page:block">
        <Table>
          <TableHeader className="bg-background [&_tr]:border-0">
            <TableRow className="hover:bg-transparent">
              {["Date", "Services", "Professional", "Amount", "Payment method", "Status"].map(
                (column, index) => (
                  <TableHead
                    key={column}
                    className={
                      index === 0 ? "h-11 rounded-l-[8px] px-4 text-ink-strong" : "text-ink-strong"
                    }
                  >
                    {column}
                  </TableHead>
                )
              )}
              <TableHead className="rounded-r-[8px] text-ink-strong">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id} className="border-stroke/50 text-ink-body">
                <TableCell className="h-16 px-4">
                  <time dateTime={payment.paidAt.toISOString()}>
                    <TwoLine
                      primary={formatShortDate(payment.paidAt)}
                      secondary={formatTime(payment.paidAt)}
                    />
                  </time>
                </TableCell>
                <TableCell>
                  <TwoLine primary={payment.service} secondary={describeService(payment)} />
                </TableCell>
                <TableCell>
                  <TwoLine
                    primary={payment.professional.name}
                    secondary={payment.professional.role}
                  />
                </TableCell>
                <TableCell className="text-ink-strong">{formatCurrency(payment.amount)}</TableCell>
                <TableCell>
                  <PaymentMethod label={payment.method} />
                </TableCell>
                <TableCell>
                  <PaymentStatusBadge refundedAt={payment.refundedAt} />
                </TableCell>
                <TableCell>
                  <span className="flex items-center justify-end gap-2">
                    <ViewReceiptButton payment={payment} onViewReceipt={onViewReceipt} />
                    <PaymentActions payment={payment} />
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}
