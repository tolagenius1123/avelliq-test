import { addDays, addHours, startOfDay } from "@/lib/date"

import type { Activity, CareRequest, EarningsSummary, MonthlyEarning, Transaction } from "../types"
import { CLIENTS } from "./clients"

const MINUTE_MS = 60_000

export const PROFESSIONAL_PROFILE = {
  role: "House Keeper",
  rating: 4.7,
  reviewCount: 124,
  isVerified: true,
  completion: 80,
  nextProfileStep: "Add your qualifications",
  payoutAccount: "****1234",
}

export function createMockCareRequests(now: Date): CareRequest[] {
  const start = addHours(addDays(startOfDay(now), 3), 14)

  return [
    {
      id: "request-mary-williams",
      client: CLIENTS.maryWilliams,
      service: "House keeping",
      start,
      end: addHours(start, 3),
      hours: 3,
      isNew: true,
    },
    {
      id: "request-james-carter",
      client: CLIENTS.jamesCarter,
      service: "Deep cleaning",
      start: addDays(start, 2),
      end: addHours(addDays(start, 2), 5),
      hours: 5,
      isNew: false,
    },
  ]
}

export function createMockActivity(now: Date): Activity[] {
  const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * MINUTE_MS)

  return [
    {
      id: "activity-request",
      kind: "request",
      title: "New booking request",
      at: minutesAgo(2),
    },
    {
      id: "activity-confirmed",
      kind: "confirmed",
      title: "Booking confirmed",
      at: minutesAgo(60),
    },
    {
      id: "activity-message",
      kind: "message",
      title: "New message",
      at: minutesAgo(120),
    },
  ]
}

export type EarningsPeriod = "this-month" | "last-month" | "this-year"

export const EARNINGS_PERIODS: { value: EarningsPeriod; label: string }[] = [
  { value: "this-month", label: "This Month" },
  { value: "last-month", label: "Last Month" },
  { value: "this-year", label: "This Year" },
]

export const EARNINGS_SUMMARIES: Record<EarningsPeriod, EarningsSummary> = {
  "this-month": {
    total: 2480,
    pending: 320,
    paidOut: 2160,
    bookings: 18,
    periodLabel: "This month",
  },
  "last-month": {
    total: 2210,
    pending: 0,
    paidOut: 2210,
    bookings: 15,
    periodLabel: "Last month",
  },
  "this-year": {
    total: 41_350,
    pending: 320,
    paidOut: 41_030,
    bookings: 212,
    periodLabel: "This year",
  },
}

export type ChartRange = "this-year" | "last-year"

export const CHART_RANGES: { value: ChartRange; label: string }[] = [
  { value: "this-year", label: "This year" },
  { value: "last-year", label: "Last year" },
]

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const toSeries = (amounts: number[]): MonthlyEarning[] =>
  MONTHS.map((month, index) => ({ month, amount: amounts[index] ?? null }))

export const MONTHLY_EARNINGS: Record<ChartRange, MonthlyEarning[]> = {
  "this-year": toSeries([1800, 2600, 4200, 5100, 3900, 3300, 4400, 3800, 6200, 8400, 2480]),
  "last-year": toSeries([1000, 2900, 4800, 7600, 4500, 3100, 4500, 3900, 8000, 4600, 3400, 5100]),
}

export function createMockTransactions(now: Date): Transaction[] {
  return [0, 1, 3, 6].map((daysAgo, index) => ({
    id: `transaction-${index}`,
    date: addDays(now, -daysAgo),
    description: "Housekeeping - Mary Williams",
    amount: 320,
    status: daysAgo === 0 ? "pending" : "completed",
  }))
}

export function getNextPayout(now: Date) {
  const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  return {
    amount: EARNINGS_SUMMARIES["this-month"].pending,
    scheduledFor: lastDayOfMonth,
  }
}
