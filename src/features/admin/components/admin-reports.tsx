"use client"

import { Calendar } from "lucide-react"
import { useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { OptionSelect } from "@/features/professional-dashboard/components/option-select"

import { useAdminReport } from "../hooks/use-admin-queries"
import { buildReport, formatPeriod, recentPeriods, toCalendarDay } from "../lib/build-report"
import type { AdminReport } from "../types"
import { BookingOutcomesCard } from "./booking-outcomes-card"
import { BookingTrendCard } from "./booking-trend-card"
import { OverviewLoadError } from "./overview-load-error"
import { ReportMetrics } from "./report-metrics"
import { ServicePerformanceCard } from "./service-performance-card"

const METRIC_COUNT = 4

function ReportContent({ data }: { data: AdminReport }) {
  const report = buildReport(data)

  return (
    <>
      <ReportMetrics report={report} />

      <div className="grid gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_22.125rem]">
        <BookingTrendCard report={report} />
        <BookingOutcomesCard report={report} />
      </div>

      <ServicePerformanceCard report={report} />
    </>
  )
}

function ReportSkeleton() {
  return (
    <div role="status" aria-label="Loading the report" className="flex flex-col gap-5">
      <div className="grid gap-3 @md/page:grid-cols-2 @xl/page:gap-4 @5xl/page:grid-cols-4">
        {Array.from({ length: METRIC_COUNT }, (_, index) => (
          <Skeleton key={index} className="h-24 rounded-[10px] bg-white" />
        ))}
      </div>
      <div className="grid gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_22.125rem]">
        <Skeleton className="h-95 rounded-[8px] bg-white" />
        <Skeleton className="h-95 rounded-[8px] bg-white" />
      </div>
      <Skeleton className="h-60 rounded-[8px] bg-white" />
    </div>
  )
}

export function AdminReports() {
  // The choice is a position, not a date, so an open page moves on with the day.
  const [selected, setSelected] = useState("0")
  const periods = recentPeriods(new Date())
  const { data, isError, refetch } = useAdminReport(toCalendarDay(periods[Number(selected)].end))

  return (
    <>
      <DashboardPageHeader
        title="Reports"
        description="Track bookings, revenue, and service performance across Avelliq."
        action={
          <OptionSelect
            aria-label="Report period"
            icon={Calendar}
            options={periods.map((period, index) => ({
              value: String(index),
              label: formatPeriod(period),
            }))}
            value={selected}
            onValueChange={setSelected}
            className="h-12 gap-2 rounded-full border-black/10 bg-white px-3.5 text-ink-body data-[size=default]:h-12"
          />
        }
      />

      {data ? (
        <ReportContent data={data} />
      ) : isError ? (
        <OverviewLoadError subject="the report" onRetry={() => void refetch()} />
      ) : (
        <ReportSkeleton />
      )}
    </>
  )
}
