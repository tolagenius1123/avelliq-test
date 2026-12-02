"use client"

import { CalendarDays, CircleCheck, Clock, Wallet } from "lucide-react"
import { useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { useNow } from "@/hooks/use-now"
import { formatCompactCurrency } from "@/lib/currency"

import {
  createMockTransactions,
  EARNINGS_PERIODS,
  EARNINGS_SUMMARIES,
  getNextPayout,
  type EarningsPeriod,
} from "../data/mock-dashboard"
import { EarningsChart } from "./earnings-chart"
import { OptionSelect } from "./option-select"
import { NextPayoutCard, PayoutHelpCard, PayoutMethodCard } from "./payout-cards"
import { TransactionsCard } from "./transactions-card"

export function ProfessionalEarnings() {
  const now = useNow()
  const [period, setPeriod] = useState<EarningsPeriod>("this-month")
  const { total, pending, paidOut, bookings, periodLabel } = EARNINGS_SUMMARIES[period]

  const stats: DashboardStat[] = [
    {
      icon: Wallet,
      label: "Total Earnings",
      value: formatCompactCurrency(total),
      hint: periodLabel,
    },
    {
      icon: Clock,
      label: "Pending Balance",
      value: formatCompactCurrency(pending),
      hint: "To be paid",
    },
    {
      icon: CircleCheck,
      label: "Paid out",
      value: formatCompactCurrency(paidOut),
      hint: "In your bank",
    },
    {
      icon: CalendarDays,
      label: "Total Bookings",
      value: bookings,
      hint: periodLabel,
    },
  ]

  return (
    <>
      <DashboardPageHeader
        title="Earnings"
        description="Track your earnings and manage your payout."
        action={
          <OptionSelect
            aria-label="Earnings period"
            options={EARNINGS_PERIODS}
            value={period}
            onValueChange={setPeriod}
            className="h-12 min-w-40 rounded-full border-0 bg-primary px-6 text-base text-primary-foreground hover:bg-primary/90 [&_svg]:text-primary-foreground!"
          />
        }
      />
      <StatGrid stats={stats} aria-label="Earnings summary" />
      <div className="grid grid-cols-1 gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_296px]">
        <div className="flex min-w-0 flex-col gap-5">
          <EarningsChart />
          {now ? (
            <TransactionsCard transactions={createMockTransactions(now)} />
          ) : (
            <Skeleton className="h-80 rounded-[16px] bg-white" />
          )}
        </div>
        <div className="grid grid-cols-1 content-start gap-5 @2xl/page:grid-cols-2 @5xl/page:grid-cols-1">
          {now ? (
            <NextPayoutCard {...getNextPayout(now)} />
          ) : (
            <Skeleton className="h-70 rounded-[16px] bg-white" />
          )}
          <div className="flex flex-col gap-5">
            <PayoutHelpCard />
            <PayoutMethodCard />
          </div>
        </div>
      </div>
    </>
  )
}
