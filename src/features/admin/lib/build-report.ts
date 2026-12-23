import type { AdminBookingStatus, ReportPeriod } from "../types"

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
  value: number
  unit: "%" | " pp" | " pts"
}

export const formatPeriod = ({ start, end }: Pick<ReportPeriod, "start" | "end">) =>
  mediumDateFormat.formatRange(start, end)

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)
const percentOf = (part: number, whole: number) => (whole === 0 ? 0 : (part / whole) * 100)
const percentChange = (current: number, prior: number) => percentOf(current - prior, prior)

const bookingTotal = ({ outcomes }: ReportPeriod) => sum(Object.values(outcomes))
const grossTotal = ({ services }: ReportPeriod) => sum(services.map(({ grossValue }) => grossValue))
const completionRate = (period: ReportPeriod) =>
  percentOf(period.outcomes.completed, bookingTotal(period))

function bucketRange({ start, end, bookingVolume }: ReportPeriod, index: number) {
  const days = Math.round((end.getTime() - start.getTime()) / DAY_MS) + 1
  const daysPerBucket = days / bookingVolume.length
  const from = new Date(start.getTime() + index * daysPerBucket * DAY_MS)
  const to = new Date(from.getTime() + (daysPerBucket - 1) * DAY_MS)
  return { from, to, daysPerBucket }
}

function describePeak(peak: number, priorPeak: number) {
  const change = Math.round(percentChange(peak, priorPeak))
  if (change === 0) return `${peak} bookings, level with the prior period's peak.`
  return `${peak} bookings, ${Math.abs(change)}% ${change > 0 ? "above" : "below"} the prior period's peak.`
}

export function buildReport(period: ReportPeriod, prior: ReportPeriod) {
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
      change: completionRate(period) - completionRate(prior),
    },
    averageRating: {
      value: period.averageRating,
      change: period.averageRating - prior.averageRating,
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
