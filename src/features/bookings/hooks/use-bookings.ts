"use client"

import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

import { useNow } from "@/hooks/use-now"

import { listBookings } from "../api"
import { isUpcoming, resolveStatus } from "../lib/status"

/** Prefixes the dashboard schedule key too, so invalidating it refreshes every booking view. */
export const bookingKeys = {
  all: ["bookings"] as const,
  list: ["bookings", "list"] as const,
}

export function useBookings() {
  const now = useNow()
  const query = useQuery({ queryKey: bookingKeys.list, queryFn: listBookings })

  const data = useMemo(() => {
    if (!now || !query.data) return null

    const bookings = query.data
      .map((booking) => ({ ...booking, status: resolveStatus(booking, now) }))
      .sort((first, second) => first.start.getTime() - second.start.getTime())
    const scheduled = bookings.filter(({ status }) => status !== "cancelled")
    const upcoming = bookings.filter(isUpcoming)

    return { now, bookings, scheduled, upcoming, next: upcoming.at(0) }
  }, [now, query.data])

  return { data, isError: query.isError, refetch: query.refetch }
}
