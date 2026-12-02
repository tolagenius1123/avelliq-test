import {
  addDays,
  DAYS_PER_WEEK,
  formatDateRange,
  formatLongWeekdayMonthDay,
  startOfDay,
} from "@/lib/date"

import type { BlockedTime, Job } from "../types"

export type CalendarView = "month" | "week" | "day"

export const CALENDAR_VIEWS: { value: CalendarView; label: string }[] = [
  { value: "month", label: "Month" },
  { value: "week", label: "Week" },
  { value: "day", label: "Day" },
]

const monthYearFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
})

const startOfWeek = (date: Date) => addDays(startOfDay(date), -date.getDay())

function getMonthDays(cursor: Date) {
  const firstOfMonth = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
  const lastOfMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0)
  const first = startOfWeek(firstOfMonth)
  const weeks = Math.ceil((lastOfMonth.getDate() + firstOfMonth.getDay()) / DAYS_PER_WEEK)
  return Array.from({ length: weeks * DAYS_PER_WEEK }, (_, index) => addDays(first, index))
}

/** Weeks start on Sunday to match the professional calendar design. */
export function getVisibleDays(view: CalendarView, cursor: Date) {
  if (view === "day") return [startOfDay(cursor)]
  if (view === "week") {
    const first = startOfWeek(cursor)
    return Array.from({ length: DAYS_PER_WEEK }, (_, index) => addDays(first, index))
  }
  return getMonthDays(cursor)
}

export function shiftCursor(view: CalendarView, cursor: Date, direction: 1 | -1) {
  if (view === "day") return addDays(cursor, direction)
  if (view === "week") return addDays(cursor, direction * DAYS_PER_WEEK)
  return new Date(cursor.getFullYear(), cursor.getMonth() + direction, 1)
}

export function describeCursor(view: CalendarView, cursor: Date) {
  if (view === "day") return formatLongWeekdayMonthDay(cursor)
  if (view === "week") {
    const days = getVisibleDays("week", cursor)
    return formatDateRange(days[0], days[DAYS_PER_WEEK - 1])
  }
  return monthYearFormat.format(cursor)
}

export const isOnDay = ({ start, end }: Pick<Job | BlockedTime, "start" | "end">, day: Date) =>
  start < addDays(day, 1) && end > day
