import type { SelectOption } from "@/components/form/select-input"
import {
  addDays,
  addHours,
  formatTime,
  parseLocalDateTime,
  rangesOverlap,
  startOfDay,
  toIsoDate,
  type TimeRange,
} from "@/lib/date"

const MINUTES_PER_HOUR = 60
const SLOT_MINUTES = 30
const MIN_DURATION_HOURS = 1
const MIN_DURATION_MINUTES = MIN_DURATION_HOURS * MINUTES_PER_HOUR
const EARLIEST_MINUTES = 6 * MINUTES_PER_HOUR
const LATEST_MINUTES = 22 * MINUTES_PER_HOUR
/** As far ahead as the server takes bookings. */
const DAYS_TO_SEARCH = 90
const LABEL_DATE = "2026-01-01"

export const TIME_BLOCKED_MESSAGE = "Not available at this time. Choose another."

export const DEFAULT_START_TIME = "15:00"
export const DEFAULT_END_TIME = "19:00"

function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * MINUTES_PER_HOUR + minutes
}

function toTime(totalMinutes: number) {
  const hours = String(Math.floor(totalMinutes / MINUTES_PER_HOUR)).padStart(2, "0")
  const minutes = String(totalMinutes % MINUTES_PER_HOUR).padStart(2, "0")
  return `${hours}:${minutes}`
}

function createTimeOptions(from: number, to: number) {
  const count = Math.floor((to - from) / SLOT_MINUTES) + 1
  return Array.from({ length: count }, (_, index) => {
    const value = toTime(from + index * SLOT_MINUTES)
    return { value, label: formatTime(parseLocalDateTime(LABEL_DATE, value)) }
  })
}

export const START_TIME_OPTIONS = createTimeOptions(
  EARLIEST_MINUTES,
  LATEST_MINUTES - MIN_DURATION_MINUTES
)

/** Start times that leave room for a booking of a fixed length before closing time. */
export const getStartTimeOptions = (hours: number) =>
  createTimeOptions(EARLIEST_MINUTES, LATEST_MINUTES - hours * MINUTES_PER_HOUR)

export const toTimeValue = (date: Date) =>
  toTime(date.getHours() * MINUTES_PER_HOUR + date.getMinutes())

export const getEndTimeOptions = (startTime: string) =>
  createTimeOptions(toMinutes(startTime) + MIN_DURATION_MINUTES, LATEST_MINUTES)

/** Keeps the booked duration when the start moves, capped at closing time. */
export function shiftEndTime(previousStart: string, previousEnd: string, nextStart: string) {
  const duration = toMinutes(previousEnd) - toMinutes(previousStart)
  return toTime(Math.min(toMinutes(nextStart) + duration, LATEST_MINUTES))
}

export const isBlocked = (range: TimeRange, blockedTimes: TimeRange[]) =>
  blockedTimes.some((blocked) => rangesOverlap(range, blocked))

const toRange = (date: string, startTime: string, endTime: string): TimeRange => ({
  start: parseLocalDateTime(date, startTime),
  end: parseLocalDateTime(date, endTime),
})

/** Start times for a booking of `hours` on that date, with the blocked ones disabled. */
export const getOpenStartTimes = (
  date: string,
  blockedTimes: TimeRange[],
  hours = MIN_DURATION_HOURS
): SelectOption[] =>
  getStartTimeOptions(hours).map((option) => {
    const start = parseLocalDateTime(date, option.value)
    return {
      ...option,
      disabled: isBlocked({ start, end: addHours(start, hours) }, blockedTimes),
    }
  })

export const getOpenEndTimes = (
  date: string,
  startTime: string,
  blockedTimes: TimeRange[]
): SelectOption[] =>
  getEndTimeOptions(startTime).map((option) => ({
    ...option,
    disabled: isBlocked(toRange(date, startTime, option.value), blockedTimes),
  }))

export const isDayBlocked = (date: Date, blockedTimes: TimeRange[], hours?: number) =>
  isBlocked({ start: date, end: addDays(date, 1) }, blockedTimes) &&
  getOpenStartTimes(toIsoDate(date), blockedTimes, hours).every(({ disabled }) => disabled)

/** The open start time closest to the given one, so an open time stays as it is. */
export function fitStartTime(
  date: string,
  startTime: string,
  blockedTimes: TimeRange[],
  hours?: number
) {
  const options = getOpenStartTimes(date, blockedTimes, hours)
  const distance = ({ value }: SelectOption) => Math.abs(toMinutes(value) - toMinutes(startTime))
  const [closest = options[0]] = options
    .filter(({ disabled }) => !disabled)
    .sort((first, second) => distance(first) - distance(second))
  return closest.value
}

/** Keeps the chosen times when they are open on that date, otherwise falls back to a short visit. */
export function fitTimes(
  date: string,
  startTime: string,
  endTime: string,
  blockedTimes: TimeRange[]
) {
  if (!isBlocked(toRange(date, startTime, endTime), blockedTimes)) return { startTime, endTime }

  const start = fitStartTime(date, startTime, blockedTimes)
  return { startTime: start, endTime: toTime(toMinutes(start) + MIN_DURATION_MINUTES) }
}

export function getFirstAvailableDate(
  today: Date,
  availableDays: number[],
  blockedTimes: TimeRange[],
  hours?: number
) {
  const tomorrow = addDays(startOfDay(today), 1)
  const candidates = Array.from({ length: DAYS_TO_SEARCH }, (_, offset) =>
    addDays(tomorrow, offset)
  )
  return (
    candidates.find(
      (date) => availableDays.includes(date.getDay()) && !isDayBlocked(date, blockedTimes, hours)
    ) ?? tomorrow
  )
}
