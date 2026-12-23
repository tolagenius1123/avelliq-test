const countFormat = new Intl.NumberFormat("en-US")
const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact" })

export const formatCount = (value: number) => countFormat.format(value)
export const formatCompactCount = (value: number) => compactFormat.format(value)

/** Admin records are always shown in Central Time, so every admin reads the same timestamp. */
const ADMIN_TIME_ZONE = "America/Chicago"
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
