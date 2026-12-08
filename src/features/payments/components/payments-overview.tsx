"use client"

import { CloudOff, Download, ReceiptText } from "lucide-react"
import Link from "next/link"
import { useMemo, useState } from "react"

import { EmptyResults } from "@/components/shared/empty-results"
import { ListFooter } from "@/components/shared/list-footer"
import { Button, buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import { paginate } from "@/lib/pagination"
import { cn } from "@/lib/utils"

import { usePayments } from "../hooks/use-payments"
import { filterPayments, summarizePayments } from "../lib/payments"
import { downloadStatement } from "../lib/statement"
import type { Payment, PaymentPeriod } from "../types"
import { PaymentPeriodFilter } from "./payment-period-filter"
import { PaymentReceiptSheet } from "./payment-receipt-sheet"
import { PaymentsTable } from "./payments-table"

const PAGE_SIZE = 8

function NoPayments({ hasAnyPayments }: { hasAnyPayments: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-center">
      <ReceiptText aria-hidden="true" strokeWidth={1.5} className="size-8 text-primary" />
      <p className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
        {hasAnyPayments ? "No payments in this period" : "No payments yet"}
      </p>
      <p className="max-w-80 text-sm leading-[1.3] text-muted-foreground">
        {hasAnyPayments
          ? "Try a different period to see more of your payments."
          : "When you book and pay for care, your receipts will show up here."}
      </p>
      {!hasAnyPayments && (
        <Link
          href={ROUTES.findCare}
          className={cn(buttonVariants({ size: "pill-sm" }), "mt-2 font-normal")}
        >
          Find care
        </Link>
      )}
    </div>
  )
}

export function PaymentsOverview() {
  const { now, payments, isError, refetch } = usePayments()
  const [period, setPeriod] = useState<PaymentPeriod>("all")
  const [page, setPage] = useState(1)
  const [receipt, setReceipt] = useState<Payment>()
  const [isReceiptOpen, setIsReceiptOpen] = useState(false)

  const stats = useMemo(
    () => (payments && now ? summarizePayments(payments, now) : null),
    [payments, now]
  )
  const filtered = useMemo(
    () => (payments && now ? filterPayments(payments, period, now) : []),
    [payments, period, now]
  )
  const slice = paginate(filtered, page, PAGE_SIZE)

  const changePeriod = (next: PaymentPeriod) => {
    setPeriod(next)
    setPage(1)
  }

  const openReceipt = (payment: Payment) => {
    setReceipt(payment)
    setIsReceiptOpen(true)
  }

  return (
    <>
      <DashboardPageHeader
        title="Payments"
        description="Every payment you've made for care, with a receipt for each one."
        action={
          <Button
            size="pill-lg"
            className="font-normal"
            disabled={!now || filtered.length === 0}
            onClick={() => now && downloadStatement(filtered, now)}
          >
            <Download aria-hidden="true" strokeWidth={1.5} />
            Download statement
          </Button>
        }
      />

      {isError ? (
        <EmptyResults
          icon={CloudOff}
          title="We couldn't load your payments"
          description="Check your connection and try again."
          actionLabel="Try again"
          onReset={() => refetch()}
        />
      ) : (
        <>
          <StatGrid stats={stats} aria-label="Payment summary" />

          {payments ? (
            <DashboardCard className="gap-5 [--card-spacing:--spacing(4)] @xl/page:[--card-spacing:--spacing(5)]">
              <div className="flex flex-col gap-5 px-(--card-spacing)">
                <PaymentPeriodFilter value={period} onChange={changePeriod} />
                {filtered.length === 0 ? (
                  <NoPayments hasAnyPayments={payments.length > 0} />
                ) : (
                  <div>
                    <PaymentsTable payments={slice.items} onViewReceipt={openReceipt} />
                    <ListFooter slice={slice} noun="payments" onPageChange={setPage} />
                  </div>
                )}
              </div>
            </DashboardCard>
          ) : (
            <Skeleton className="h-120 rounded-[12px] bg-white" />
          )}
        </>
      )}

      <PaymentReceiptSheet payment={receipt} open={isReceiptOpen} onOpenChange={setIsReceiptOpen} />
    </>
  )
}
