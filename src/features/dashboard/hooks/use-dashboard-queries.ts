"use client"

import { keepPreviousData, useQuery } from "@tanstack/react-query"

import { DAYS_PER_WEEK, addDays, startOfDay, toIsoDate } from "@/lib/date"

import { getBookingSchedule, getDashboardHeader, getDashboardOverview } from "../api"

export const dashboardKeys = {
  header: ["dashboard", "header"] as const,
  overview: ["dashboard", "overview"] as const,
  schedule: (weekStart: Date) => ["bookings", "schedule", toIsoDate(weekStart)] as const,
}

export function useDashboardHeader() {
  return useQuery({
    queryKey: dashboardKeys.header,
    queryFn: getDashboardHeader,
  })
}

export function useDashboardOverview() {
  return useQuery({
    queryKey: dashboardKeys.overview,
    queryFn: getDashboardOverview,
  })
}

/** Bookings for the local week starting on the given day; the previous week stays visible while the next loads. */
export function useWeekSchedule(weekStart: Date | undefined) {
  const from = weekStart && startOfDay(weekStart)

  return useQuery({
    queryKey: dashboardKeys.schedule(from ?? new Date(0)),
    queryFn: () => getBookingSchedule(from!, addDays(from!, DAYS_PER_WEEK)),
    enabled: Boolean(from),
    placeholderData: keepPreviousData,
  })
}
