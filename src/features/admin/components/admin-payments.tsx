"use client"

import { CircleX, Clock, CreditCard, RotateCcw } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { formatCurrency } from "@/lib/currency"

import { MOCK_PAYMENTS } from "../data/mock-payments"
import { useSampleDirectory } from "../hooks/use-sample-directory"
import {
  dateOptions,
  filterPayments,
  INITIAL_PAYMENT_FILTERS,
  PAYMENT_STATUS_LABELS,
  statusOptions,
} from "../lib/filter-records"
import { formatCard, formatCount } from "../lib/format"
import { summarizePayments } from "../lib/summarize-payments"
import type { AdminPayment } from "../types"
import { CentralTime } from "./central-time"
import { ExportButton } from "./export-button"
import { PaymentDetailsSheet } from "./payment-details-sheet"
import { DirectoryFilter, RecordsDirectory, type RecordColumn } from "./records-directory"
import { PaymentBadge } from "./status-badges"

const STATUS_OPTIONS = statusOptions(PAYMENT_STATUS_LABELS)
const DATE_OPTIONS = dateOptions("All dates")

const SUMMARY = summarizePayments(MOCK_PAYMENTS)

const STATS: DashboardStat[] = [
  { icon: CreditCard, label: "Net collected", value: formatCurrency(SUMMARY.collected) },
  { icon: Clock, label: "Pending", value: formatCurrency(SUMMARY.pending) },
  { icon: RotateCcw, label: "Refunded", value: formatCurrency(SUMMARY.refunded) },
  { icon: CircleX, label: "Failed", value: formatCount(SUMMARY.failedCount) },
]

const DETAIL_COLUMNS: RecordColumn<AdminPayment>[] = [
  { header: "Payment ID", cell: ({ id }) => id },
  { header: "Booking ID", cell: ({ bookingId }) => bookingId },
  { header: "Client", cell: ({ client }) => client },
  { header: "Method", cell: ({ card }) => formatCard(card) },
  {
    header: "Amount",
    cell: ({ amount }) => formatCurrency(amount),
    className: "pr-6 text-right",
    cellClassName: "tabular-nums",
  },
  { header: "Status", cell: ({ status }) => <PaymentBadge status={status} /> },
  {
    header: "Updated",
    cell: ({ updatedAt }) => (
      <>
        <CentralTime date={updatedAt} show="date" className="block" />
        <span className="text-muted-foreground">
          <CentralTime date={updatedAt} show="time" /> CT
        </span>
      </>
    ),
    cellClassName: "py-3.5",
  },
]

export function AdminPayments() {
  const directory = useSampleDirectory({
    items: MOCK_PAYMENTS,
    initialFilters: INITIAL_PAYMENT_FILTERS,
    filter: filterPayments,
  })
  const { filters, update, slice } = directory
  const [viewing, setViewing] = useState<AdminPayment | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const renderDetailsButton = (payment: AdminPayment) => (
    <Button
      variant="link"
      aria-label={`View details for ${payment.id}`}
      onClick={() => {
        setViewing(payment)
        setIsDetailsOpen(true)
      }}
      className="h-9.5 px-1 text-sm font-normal text-primary"
    >
      View details
    </Button>
  )

  return (
    <>
      <DashboardPageHeader
        title="Payments"
        description="Monitor payments, refunds, and transaction status across Avelliq."
        action={<ExportButton noun="payments" />}
      />

      <StatGrid aria-label="Payment totals" stats={STATS} />

      <RecordsDirectory
        directory={directory}
        initialFilters={INITIAL_PAYMENT_FILTERS}
        title="Transactions"
        note={`${slice?.total ?? 0} ${slice?.total === 1 ? "payment" : "payments"} · USD`}
        noun="payments"
        searchLabel="Search payments by payment ID, booking ID or client"
        searchPlaceholder="Search payments"
        filters={
          <>
            <DirectoryFilter
              label="Filter by status"
              options={STATUS_OPTIONS}
              value={filters.status}
              onChange={(status) => update({ status })}
            />
            <DirectoryFilter
              label="Filter by last update"
              options={DATE_OPTIONS}
              value={filters.date}
              onChange={(date) => update({ date })}
            />
          </>
        }
        columns={[
          ...DETAIL_COLUMNS,
          { header: "Action", cell: renderDetailsButton, className: "w-32 text-center" },
        ]}
        renderCard={(payment) => (
          <div className="flex flex-col gap-2 text-sm leading-[1.3]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-ink-strong">{payment.client}</p>
              <p className="text-ink-strong tabular-nums">{formatCurrency(payment.amount)}</p>
            </div>
            <p className="text-muted-foreground">
              {payment.id} · {payment.bookingId}
            </p>
            <p className="text-muted-foreground">{formatCard(payment.card)}</p>
            <CentralTime
              date={payment.updatedAt}
              show="date-time"
              className="text-xs text-muted-foreground"
            />
            <div className="flex items-center justify-between gap-3">
              <PaymentBadge status={payment.status} />
              {renderDetailsButton(payment)}
            </div>
          </div>
        )}
      />

      <PaymentDetailsSheet payment={viewing} open={isDetailsOpen} onOpenChange={setIsDetailsOpen} />
    </>
  )
}
