"use client"

import { Calendar } from "lucide-react"
import { useState } from "react"

import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { OptionSelect } from "@/features/professional-dashboard/components/option-select"

import { REPORT_PERIODS } from "../data/mock-reports"
import { buildReport, formatPeriod } from "../lib/build-report"
import { BookingOutcomesCard } from "./booking-outcomes-card"
import { BookingTrendCard } from "./booking-trend-card"
import { ReportMetrics } from "./report-metrics"
import { ServicePerformanceCard } from "./service-performance-card"

const PERIOD_OPTIONS = REPORT_PERIODS.slice(0, -1).map((period) => ({
  value: period.id,
  label: formatPeriod(period),
}))

export function AdminReports() {
  const [periodId, setPeriodId] = useState(PERIOD_OPTIONS[0].value)
  const index = REPORT_PERIODS.findIndex(({ id }) => id === periodId)
  const report = buildReport(REPORT_PERIODS[index], REPORT_PERIODS[index + 1])

  return (
    <>
      <DashboardPageHeader
        title="Reports"
        description="Track bookings, revenue, and service performance across Avelliq."
        action={
          <OptionSelect
            aria-label="Report period"
            icon={Calendar}
            options={PERIOD_OPTIONS}
            value={periodId}
            onValueChange={setPeriodId}
            className="h-12 gap-2 rounded-full border-black/10 bg-white px-3.5 text-ink-body data-[size=default]:h-12"
          />
        }
      />

      <ReportMetrics report={report} />

      <div className="grid gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_22.125rem]">
        <BookingTrendCard report={report} />
        <BookingOutcomesCard report={report} />
      </div>

      <ServicePerformanceCard report={report} />
    </>
  )
}
