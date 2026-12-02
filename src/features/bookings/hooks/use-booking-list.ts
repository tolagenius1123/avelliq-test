"use client"

import { useFilteredList } from "@/hooks/use-filtered-list"

import { ALL_SERVICES, BOOKING_TABS, BOOKINGS_PAGE_SIZE } from "../data/options"
import { filterBookings, matchesTab, type BookingFilters } from "../lib/filter-bookings"
import type { Booking } from "../types"

const INITIAL_FILTERS: BookingFilters = {
  tab: "all",
  query: "",
  service: ALL_SERVICES,
  dateRange: "all",
  sort: "upcoming",
}

export function useBookingList(bookings: Booking[], now: Date) {
  const { filters, update, setPage, slice } = useFilteredList({
    items: bookings,
    initialFilters: INITIAL_FILTERS,
    pageSize: BOOKINGS_PAGE_SIZE,
    filter: (items, current) => filterBookings(items, current, now),
  })

  return {
    filters,
    update,
    setPage,
    tabs: BOOKING_TABS.map(({ value, label }) => ({
      value,
      label: `${label} (${bookings.filter((booking) => matchesTab(booking, value)).length})`,
    })),
    slice,
    reset: () => update({ ...INITIAL_FILTERS, tab: filters.tab, sort: filters.sort }),
  }
}
