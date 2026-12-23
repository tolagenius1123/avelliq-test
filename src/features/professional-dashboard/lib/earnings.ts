import { CalendarDays, Clock, TrendingUp, Wallet } from "lucide-react"

import type { DashboardStat } from "@/features/dashboard/types"
import { formatCompactCurrency } from "@/lib/currency"
import { formatMonth, toIsoDate } from "@/lib/date"

import type { EarningsTotals, MonthlyEarning, MonthlyEarningsTotals } from "../types"

const MONTHS_PER_YEAR = 12

export type EarningsPeriod = "this-month" | "last-month" | "this-year"

export const EARNINGS_PERIODS: { value: EarningsPeriod; label: string }[] = [
  { value: "this-month", label: "This Month" },
  { value: "last-month", label: "Last Month" },
  { value: "this-year", label: "This Year" },
]

const PERIOD_HINTS: Record<EarningsPeriod, string> = {
  "this-month": "This month",
  "last-month": "Last month",
  "this-year": "This year",
}

export type ChartRange = "this-year" | "last-year"

export const CHART_RANGES: { value: ChartRange; label: string }[] = [
  { value: "this-year", label: "This year" },
  { value: "last-year", label: "Last year" },
]

/** e.g. "2026-12", as the API names months. */
const toMonthKey = (date: Date) => toIsoDate(date).slice(0, "YYYY-MM".length)

function isInPeriod(month: string, period: EarningsPeriod, now: Date) {
  if (period === "this-year") return month.startsWith(`${now.getFullYear()}-`)
  const monthOffset = period === "last-month" ? -1 : 0
  return month === toMonthKey(new Date(now.getFullYear(), now.getMonth() + monthOffset))
}

export const sumEarnings = (months: MonthlyEarningsTotals[], period: EarningsPeriod, now: Date) =>
  months
    .filter(({ month }) => isInPeriod(month, period, now))
    .reduce<EarningsTotals>(
      (total, { amount, lateCancellationAmount, hours, bookings }) => ({
        amount: total.amount + amount,
        lateCancellationAmount: total.lateCancellationAmount + lateCancellationAmount,
        hours: total.hours + hours,
        bookings: total.bookings + bookings,
      }),
      { amount: 0, lateCancellationAmount: 0, hours: 0, bookings: 0 }
    )

export function toEarningsStats(
  months: MonthlyEarningsTotals[],
  period: EarningsPeriod,
  now: Date
): DashboardStat[] {
  const { amount, lateCancellationAmount, hours, bookings } = sumEarnings(months, period, now)
  const hint = PERIOD_HINTS[period]

  return [
    {
      icon: Wallet,
      label: "Total Earnings",
      value: formatCompactCurrency(amount),
      hint: lateCancellationAmount
        ? `${hint}, with ${formatCompactCurrency(lateCancellationAmount)} from late cancellations`
        : hint,
    },
    { icon: CalendarDays, label: "Completed Bookings", value: bookings, hint },
    { icon: Clock, label: "Hours Worked", value: hours, hint },
    {
      icon: TrendingUp,
      label: "Average Booking",
      value: formatCompactCurrency(bookings ? (amount - lateCancellationAmount) / bookings : 0),
      hint: "Per completed booking",
    },
  ]
}

export function toChartSeries(
  months: MonthlyEarningsTotals[],
  range: ChartRange,
  now: Date
): MonthlyEarning[] {
  const amounts = new Map(months.map(({ month, amount }) => [month, amount]))
  const year = now.getFullYear() - (range === "last-year" ? 1 : 0)

  return Array.from({ length: MONTHS_PER_YEAR }, (_, index) => {
    const start = new Date(year, index)
    return {
      month: formatMonth(start),
      amount: start > now ? null : (amounts.get(toMonthKey(start)) ?? 0),
    }
  })
}
