import { getDayDifference } from "@/lib/date"

import {
  ALL_SERVICES,
  DATE_RANGES,
  type BookingDateRange,
  type BookingSort,
  type BookingTab,
} from "../data/options"
import type { Booking } from "../types"
import { isUpcoming } from "./status"

export interface BookingFilters {
  tab: BookingTab
  query: string
  service: string
  dateRange: BookingDateRange
  sort: BookingSort
}

export function matchesTab(booking: Booking, tab: BookingTab) {
  if (tab === "all") return true
  return tab === "upcoming" ? isUpcoming(booking) : booking.status === tab
}

function matchesQuery({ id, professional }: Booking, query: string) {
  const term = query.trim().toLowerCase()
  return [id, professional.name].some((text) => text.toLowerCase().includes(term))
}

interface Scheduled {
  start: Date
  end: Date
}

export function isInDateRange({ start }: Scheduled, value: BookingDateRange, now: Date) {
  const range = DATE_RANGES.find((candidate) => candidate.value === value)
  const offset = getDayDifference(now, start)
  return range !== undefined && offset >= range.from && offset <= range.to
}

const byStart = (first: Scheduled, second: Scheduled) =>
  first.start.getTime() - second.start.getTime()

/** "Upcoming first" puts items still ahead first, open ones before the rest, then the most recent past. */
export function sortByTimeline<T extends Scheduled>(
  items: T[],
  sort: BookingSort,
  now: Date,
  isOpen: (item: T) => boolean
) {
  const oldestFirst = [...items].sort(byStart)
  if (sort === "oldest") return oldestFirst
  if (sort === "newest") return oldestFirst.reverse()

  const ahead = oldestFirst.filter(({ end }) => end > now)
  const behind = oldestFirst.filter(({ end }) => end <= now)
  return [...ahead.filter(isOpen), ...ahead.filter((item) => !isOpen(item)), ...behind.reverse()]
}

export function filterBookings(bookings: Booking[], filters: BookingFilters, now: Date) {
  const { tab, query, service, dateRange, sort } = filters
  const matches = bookings.filter(
    (booking) =>
      matchesTab(booking, tab) &&
      matchesQuery(booking, query) &&
      (service === ALL_SERVICES || booking.service === service) &&
      isInDateRange(booking, dateRange, now)
  )

  return sortByTimeline(matches, sort, now, isUpcoming)
}
