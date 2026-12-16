import { CalendarDays, CircleCheck, Receipt, Wallet } from "lucide-react"

import type { Booking } from "@/features/bookings/types"
import type { DashboardStat } from "@/features/dashboard/types"
import { formatCurrency } from "@/lib/currency"
import { formatShortDate } from "@/lib/date"

import type { Payment, PaymentPeriod } from "../types"

export const PAYMENT_PERIODS: readonly {
  value: PaymentPeriod
  label: string
}[] = [
  { value: "all", label: "All payments" },
  { value: "this-month", label: "This month" },
  { value: "last-month", label: "Last month" },
  { value: "last-6-months", label: "Last 6 months" },
  { value: "last-12-months", label: "Last 12 months" },
]

export function toPayments(bookings: Booking[]): Payment[] {
  return bookings
    .flatMap(
      ({ id, paidAt, refundedAt, price, service, serviceDetail, professional, paymentLabel }) =>
        paidAt
          ? [
              {
                id,
                paidAt,
                refundedAt,
                amount: price.total,
                service,
                serviceDetail,
                hours: price.hours,
                professional,
                method: paymentLabel,
              },
            ]
          : []
    )
    .sort((first, second) => second.paidAt.getTime() - first.paidAt.getTime())
}

const startOfMonth = (date: Date, monthOffset = 0) =>
  new Date(date.getFullYear(), date.getMonth() + monthOffset, 1)

/** Each range runs from the first of a month up to, but not including, the first of the end month. */
const PERIOD_MONTHS: Record<Exclude<PaymentPeriod, "all">, [from: number, to: number]> = {
  "this-month": [0, 1],
  "last-month": [-1, 0],
  "last-6-months": [-5, 1],
  "last-12-months": [-11, 1],
}

const isWithinMonths = (date: Date, now: Date, [from, to]: [number, number]) =>
  date >= startOfMonth(now, from) && date < startOfMonth(now, to)

export function filterPayments(payments: Payment[], period: PaymentPeriod, now: Date) {
  if (period === "all") return payments
  return payments.filter(({ paidAt }) => isWithinMonths(paidAt, now, PERIOD_MONTHS[period]))
}

const sumAmounts = (payments: Payment[]) =>
  payments.reduce((total, { amount }) => total + amount, 0)

function describeMonthChange(thisMonth: number, lastMonth: number) {
  if (lastMonth === 0) return thisMonth === 0 ? "Nothing paid yet" : "Nothing paid last month"

  const change = Math.round(((thisMonth - lastMonth) / lastMonth) * 100)
  return `${change > 0 ? "+" : ""}${change}% vs last month`
}

export function summarizePayments(payments: Payment[], now: Date): DashboardStat[] {
  const kept = payments.filter(({ refundedAt }) => !refundedAt)
  const thisMonth = sumAmounts(filterPayments(kept, "this-month", now))
  const lastMonth = sumAmounts(filterPayments(kept, "last-month", now))
  const latest = payments.at(0)

  return [
    {
      icon: Wallet,
      label: "Total spent",
      value: formatCurrency(sumAmounts(kept)),
      hint: "For all services",
    },
    {
      icon: CalendarDays,
      label: "This month",
      value: formatCurrency(thisMonth),
      hint: describeMonthChange(thisMonth, lastMonth),
    },
    {
      icon: CircleCheck,
      label: "Successful payments",
      value: kept.length,
      hint: "Card payments completed",
    },
    {
      icon: Receipt,
      label: "Last payment",
      value: latest ? formatShortDate(latest.paidAt) : "None yet",
      hint: latest ? formatCurrency(latest.amount) : "Book care to get started",
    },
  ]
}

const LAST_FOUR_PATTERN = /(\d{4})$/

export function maskCardLabel(label: string) {
  const lastFour = LAST_FOUR_PATTERN.exec(label)?.[1]
  return lastFour ? `•••• ${lastFour}` : label
}
