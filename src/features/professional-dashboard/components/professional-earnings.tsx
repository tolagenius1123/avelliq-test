"use client"

import { useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import { useNow } from "@/hooks/use-now"

import { useEarnings } from "../hooks/use-earnings"
import { EARNINGS_PERIODS, toEarningsStats, type EarningsPeriod } from "../lib/earnings"
import { EarningsChart } from "./earnings-chart"
import { JobsLoadError } from "./jobs-load-error"
import { OptionSelect } from "./option-select"
import { PayoutHelpCard } from "./payout-help-card"
import { PayoutMethodCard } from "./payout-method-card"
import { TransactionsCard } from "./transactions-card"
import { UpcomingEarningsCard } from "./upcoming-earnings-card"

export function ProfessionalEarnings() {
  const now = useNow()
  const { data: earnings, isError, refetch } = useEarnings()
  const [period, setPeriod] = useState<EarningsPeriod>("this-month")

  return (
    <>
      <DashboardPageHeader
        title="Earnings"
        description="Track what you earn from your bookings."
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
      {isError && !earnings ? (
        <JobsLoadError subject="earnings" onRetry={() => refetch()} />
      ) : (
        <>
          <StatGrid
            stats={earnings && now ? toEarningsStats(earnings.months, period, now) : null}
            aria-label="Earnings summary"
          />
          <div className="grid grid-cols-1 gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_296px]">
            <div className="flex min-w-0 flex-col gap-5">
              {earnings && now ? (
                <>
                  <EarningsChart months={earnings.months} now={now} />
                  <TransactionsCard transactions={earnings.transactions} />
                </>
              ) : (
                <>
                  <Skeleton className="h-90 rounded-[16px] bg-white" />
                  <Skeleton className="h-80 rounded-[16px] bg-white" />
                </>
              )}
            </div>
            <div className="grid grid-cols-1 content-start gap-5 @2xl/page:grid-cols-2 @5xl/page:grid-cols-1">
              {earnings ? (
                <UpcomingEarningsCard {...earnings.upcoming} />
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
      )}
    </>
  )
}
