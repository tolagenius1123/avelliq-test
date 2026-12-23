"use client"

import { CircleX, Clock, CreditCard, RotateCcw } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { formatCurrency } from "@/lib/currency"

import { useAdminPaymentMetrics, useAdminPayments } from "../hooks/use-admin-queries"
import {
  dateOptions,
  INITIAL_PAYMENT_FILTERS,
  PAYMENT_STATUS_LABELS,
  statusOptions,
} from "../lib/filter-records"
import { formatCount, formatPaymentMethod } from "../lib/format"
import type { AdminPayment, PaymentMetrics } from "../types"
import { CentralTime } from "./central-time"
import { ExportButton } from "./export-button"
import { PaymentDetailsSheet } from "./payment-details-sheet"
import { DirectoryFilter, RecordsDirectory, type RecordColumn } from "./records-directory"
import { PaymentBadge } from "./status-badges"

const STATUS_OPTIONS = statusOptions(PAYMENT_STATUS_LABELS)
const DATE_OPTIONS = dateOptions("All dates")

const toPaymentStats = (metrics: PaymentMetrics): DashboardStat[] => [
  { icon: CreditCard, label: "Net collected", value: formatCurrency(metrics.collected) },
  { icon: Clock, label: "Pending", value: formatCurrency(metrics.pending) },
  { icon: RotateCcw, label: "Refunded", value: formatCurrency(metrics.refunded) },
  { icon: CircleX, label: "Failed", value: formatCount(metrics.failedCount) },
]

const DETAIL_COLUMNS: RecordColumn<AdminPayment>[] = [
  { header: "Booking ID", cell: ({ id }) => `#${id}` },
  { header: "Client", cell: ({ client }) => client },
  { header: "Professional", cell: ({ professional }) => professional },
  { header: "Method", cell: ({ method }) => formatPaymentMethod(method) },
  {
    header: "Amount",
    cell: ({ amount }) => formatCurrency(amount),
    className: "pr-6 text-right",
    cellClassName: "tabular-nums",
  },
  { header: "Status", cell: ({ status }) => <PaymentBadge status={status} /> },
  {
    header: "Date",
    cell: ({ createdAt }) => (
      <>
        <CentralTime date={createdAt} show="date" className="block" />
        <span className="text-muted-foreground">
          <CentralTime date={createdAt} show="time" /> CT
        </span>
      </>
    ),
    cellClassName: "py-3.5",
  },
]

export function AdminPayments() {
  const directory = useAdminPayments()
  const { data: metrics } = useAdminPaymentMetrics()
  const { filters, update, slice } = directory
  const [viewing, setViewing] = useState<AdminPayment | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const renderDetailsButton = (payment: AdminPayment) => (
    <Button
      variant="link"
      aria-label={`View payment details for booking ${payment.id}`}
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

      <StatGrid aria-label="Payment totals" stats={metrics ? toPaymentStats(metrics) : null} />

      <RecordsDirectory
        directory={directory}
        initialFilters={INITIAL_PAYMENT_FILTERS}
        title="Transactions"
        note={
          slice && `${formatCount(slice.total)} ${slice.total === 1 ? "payment" : "payments"} · USD`
        }
        noun="payments"
        searchLabel="Search payments by booking ID, client, professional or Stripe payment ID"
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
              label="Filter by payment date"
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
              #{payment.id} · {payment.professional}
            </p>
            <p className="text-muted-foreground">{formatPaymentMethod(payment.method)}</p>
            <CentralTime
              date={payment.createdAt}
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
