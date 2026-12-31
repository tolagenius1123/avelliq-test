import type { AdminBookingStatus, AdminReport, ReportPeriod } from "../types"
import { ADMIN_TIME_ZONE, formatCount, parseCalendarDay } from "./format"

const DAY_MS = 86_400_000

const UTC = { timeZone: "UTC" } as const
const monthDayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", ...UTC })
const mediumDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  ...UTC,
})

const OUTCOME_ORDER: AdminBookingStatus[] = ["completed", "upcoming", "in-progress", "cancelled"]

export interface MetricChange {
  /** Null when the prior period has nothing to compare with. */
  value: number | null
  unit: "%" | " pp" | " pts"
}

const centralDayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: ADMIN_TIME_ZONE })

const PERIOD_DAYS = 30
const PERIOD_COUNT = 6

/** The latest reporting periods, newest first. Today, in Central Time, is the last day of the first one. */
export function recentPeriods(now: Date) {
  const today = parseCalendarDay(centralDayFormat.format(now)).getTime()
  return Array.from({ length: PERIOD_COUNT }, (_, index) => {
    const end = new Date(today - index * PERIOD_DAYS * DAY_MS)
    return { start: new Date(end.getTime() - (PERIOD_DAYS - 1) * DAY_MS), end }
  })
}

export const toCalendarDay = (date: Date) => date.toISOString().slice(0, 10)

export const formatPeriod = ({ start, end }: Pick<ReportPeriod, "start" | "end">) =>
  mediumDateFormat.formatRange(start, end)

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)
const percentOf = (part: number, whole: number) => (whole === 0 ? 0 : (part / whole) * 100)
const percentChange = (current: number, prior: number) =>
  prior === 0 ? null : percentOf(current - prior, prior)
const difference = (current: number | null, prior: number | null) =>
  current === null || prior === null ? null : current - prior

const bookingTotal = ({ outcomes }: ReportPeriod) => sum(Object.values(outcomes))
const grossTotal = ({ services }: ReportPeriod) => sum(services.map(({ grossValue }) => grossValue))
const completionRate = (period: ReportPeriod) => {
  const total = bookingTotal(period)
  return total === 0 ? null : percentOf(period.outcomes.completed, total)
}

function bucketRange({ start, end, bookingVolume }: ReportPeriod, index: number) {
  const days = Math.round((end.getTime() - start.getTime()) / DAY_MS) + 1
  const daysPerBucket = days / bookingVolume.length
  const from = new Date(start.getTime() + index * daysPerBucket * DAY_MS)
  const to = new Date(from.getTime() + (daysPerBucket - 1) * DAY_MS)
  return { from, to, daysPerBucket }
}

export const countBookings = (count: number) =>
  `${formatCount(count)} ${count === 1 ? "booking" : "bookings"}`

function describePeak(peak: number, priorPeak: number) {
  const bookings = countBookings(peak)
  const change = percentChange(peak, priorPeak)
  if (change === null) return `${bookings}. There were none in the prior period.`
  if (Math.round(change) === 0) return `${bookings}, level with the prior period's peak.`
  return `${bookings}, ${Math.abs(Math.round(change))}% ${change > 0 ? "above" : "below"} the prior period's peak.`
}

export function buildReport({ current: period, prior }: AdminReport) {
  const total = bookingTotal(period)
  const gross = grossTotal(period)
  const peak = Math.max(...period.bookingVolume)
  const peakIndex = period.bookingVolume.indexOf(peak)
  const peakRange = bucketRange(period, peakIndex)

  return {
    totalBookings: { value: total, change: percentChange(total, bookingTotal(prior)) },
    grossValue: { value: gross, change: percentChange(gross, grossTotal(prior)) },
    completionRate: {
      value: completionRate(period),
      change: difference(completionRate(period), completionRate(prior)),
    },
    averageRating: {
      value: period.averageRating,
      change: difference(period.averageRating, prior.averageRating),
    },
    trend: period.bookingVolume.map((current, index) => ({
      label: monthDayFormat.format(bucketRange(period, index).from),
      current,
      prior: prior.bookingVolume[index],
    })),
    peak: {
      index: peakIndex,
      label: monthDayFormat.formatRange(peakRange.from, peakRange.to).replace(/\s*–\s*/g, "–"),
      summary: describePeak(peak, Math.max(...prior.bookingVolume)),
    },
    daysPerBucket: peakRange.daysPerBucket,
    outcomes: OUTCOME_ORDER.map((status) => ({
      status,
      count: period.outcomes[status],
      share: percentOf(period.outcomes[status], total),
    })),
    services: [...period.services]
      .sort((first, second) => second.bookings - first.bookings)
      .map((service) => ({ ...service, share: percentOf(service.bookings, total) })),
    comparedWith: formatPeriod(prior),
  }
}

export type Report = ReturnType<typeof buildReport>
