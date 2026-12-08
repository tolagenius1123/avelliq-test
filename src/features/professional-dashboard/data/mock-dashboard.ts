import { addDays, addHours, startOfDay } from "@/lib/date"

import type {
  Activity,
  CareRequest,
  CareRequestStatus,
  EarningsSummary,
  MonthlyEarning,
  Transaction,
} from "../types"
import { CLIENTS } from "./clients"
import { RATING_SUMMARY } from "./mock-reviews"

const MINUTE_MS = 60_000

export const PROFESSIONAL_PROFILE = {
  role: "House Keeper",
  rating: RATING_SUMMARY.average,
  reviewCount: RATING_SUMMARY.total,
  isVerified: true,
  completion: 80,
  nextProfileStep: "Add your qualifications",
  payoutAccount: "****1234",
}

interface CareRequestTemplate extends Omit<
  CareRequest,
  "id" | "start" | "end" | "status" | "isNew"
> {
  dayOffset: number
  startHour: number
  status?: CareRequestStatus
  isNew?: boolean
}

const BROOKLYN = "Brooklyn, NY"

/** Pending requests in the past show as expired, so one template starts yesterday. */
const CARE_REQUEST_TEMPLATES: CareRequestTemplate[] = [
  {
    client: CLIENTS.emilyChen,
    service: "Childcare",
    serviceDetail: "Babysitting",
    careFor: "2 children",
    dayOffset: 5,
    startHour: 9,
    hours: 5,
    hourlyRate: 22,
    distanceMiles: 2.1,
    city: BROOKLYN,
    description:
      "Please prepare healthy snacks for the children and engage them with outdoor activities if possible. The youngest usually does homework at 11:30 AM. Also, the eldest does not eat nuts, so please check snacks before handing them over.",
    isNew: true,
  },
  {
    client: CLIENTS.maryWilliams,
    service: "Housekeeping",
    serviceDetail: "Cleaning",
    careFor: "2 bedroom apartment",
    dayOffset: 3,
    startHour: 14,
    hours: 3,
    hourlyRate: 30,
    distanceMiles: 1.4,
    city: BROOKLYN,
    description: "A full clean of the kitchen and bathrooms, plus a change of bed linen.",
    isNew: true,
  },
  {
    client: CLIENTS.graceOkafor,
    service: "Senior care",
    serviceDetail: "Care visit",
    careFor: "1 adult",
    dayOffset: 6,
    startHour: 9,
    hours: 4,
    hourlyRate: 25,
    distanceMiles: 3.5,
    city: BROOKLYN,
    description:
      "Company and light help around the house for my mother. A short walk before lunch, weather permitting.",
  },
  {
    client: CLIENTS.jamesCarter,
    service: "Housekeeping",
    serviceDetail: "Deep cleaning",
    careFor: "3 bedroom house",
    dayOffset: 8,
    startHour: 9,
    hours: 5,
    hourlyRate: 32,
    distanceMiles: 4.8,
    city: BROOKLYN,
    description: "Deep clean before guests arrive. Please bring eco friendly supplies.",
  },
  {
    client: CLIENTS.eneomaAdebayo,
    service: "Childcare",
    serviceDetail: "After-school care",
    careFor: "1 child",
    dayOffset: 4,
    startHour: 15,
    hours: 4,
    hourlyRate: 18,
    distanceMiles: 1.8,
    city: BROOKLYN,
    description: "Pick-up from school, homework help first, then a light snack.",
    status: "accepted",
  },
  {
    client: CLIENTS.emilyChen,
    service: "Childcare",
    serviceDetail: "Babysitting",
    careFor: "2 children",
    dayOffset: 10,
    startHour: 18,
    hours: 3,
    hourlyRate: 20,
    distanceMiles: 2.1,
    city: BROOKLYN,
    description: "Evening babysitting. Bedtime is at 8 PM.",
    status: "accepted",
  },
  {
    client: CLIENTS.graceOkafor,
    service: "Senior care",
    serviceDetail: "Live-in caregiver",
    careFor: "1 adult",
    dayOffset: 12,
    startHour: 8,
    hours: 10,
    hourlyRate: 20,
    distanceMiles: 4.2,
    city: BROOKLYN,
    description: "Live-in care over a long weekend while the family travels.",
    status: "declined",
  },
  {
    client: CLIENTS.jamesCarter,
    service: "Housekeeping",
    serviceDetail: "Cleaning",
    careFor: "3 bedroom house",
    dayOffset: -1,
    startHour: 10,
    hours: 3,
    hourlyRate: 30,
    distanceMiles: 4.8,
    city: BROOKLYN,
    description: "Weekly clean. Spare key with the concierge.",
  },
]

export function createMockCareRequests(now: Date): CareRequest[] {
  const midnight = startOfDay(now)

  return CARE_REQUEST_TEMPLATES.map(
    ({ dayOffset, startHour, status, isNew, ...details }, index) => {
      const start = addHours(addDays(midnight, dayOffset), startHour)
      return {
        ...details,
        id: `request-${index + 1}`,
        start,
        end: addHours(start, details.hours),
        status: status ?? "pending",
        isNew: isNew ?? false,
      }
    }
  )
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
