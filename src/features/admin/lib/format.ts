import type { OverviewPeriod } from "../types"

const countFormat = new Intl.NumberFormat("en-US")
const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact" })

export const formatCount = (value: number) => countFormat.format(value)
export const formatCompactCount = (value: number) => compactFormat.format(value)

/** Admin records are always shown in Central Time, so every admin reads the same timestamp. */
export const ADMIN_TIME_ZONE = "America/Chicago"
const centralDateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: ADMIN_TIME_ZONE,
})
const centralTimeFormat = new Intl.DateTimeFormat("en-US", {
  timeStyle: "short",
  timeZone: ADMIN_TIME_ZONE,
})
const centralClockFormat = new Intl.DateTimeFormat("en-US", {
  timeStyle: "medium",
  timeZone: ADMIN_TIME_ZONE,
})

export const formatCentralDate = (date: Date) => centralDateFormat.format(date)
export const formatCentralTime = (date: Date) => centralTimeFormat.format(date)
export const formatCentralClock = (date: Date) => `${centralClockFormat.format(date)} CT`
export const formatCentralDateTime = (date: Date) =>
  `${formatCentralDate(date)} · ${formatCentralTime(date)} CT`

export const formatRating = (rating: number) => `${rating.toFixed(1)} / 5`

export const formatPercent = (value: number) => `${value.toFixed(1)}%`

/** The method is empty until a client enters a card. */
export const formatPaymentMethod = (method: string) => method || "No card charged"

/** The API names calendar days, e.g. "2026-12-31", which UTC reads back unchanged. */
export const parseCalendarDay = (day: string) => new Date(`${day}T00:00:00Z`)

const calendarDayFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" })
const monthDayFormat = calendarDayFormat({ month: "short", day: "numeric" })

const GROWTH_LABEL_FORMATS: Record<OverviewPeriod, Intl.DateTimeFormat> = {
  "7-days": calendarDayFormat({ weekday: "short" }),
  "30-days": monthDayFormat,
  "90-days": monthDayFormat,
  yearly: calendarDayFormat({ month: "short" }),
}

export const formatGrowthLabel = (start: string, period: OverviewPeriod) =>
  GROWTH_LABEL_FORMATS[period].format(parseCalendarDay(start))
