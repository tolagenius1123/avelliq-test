import { apiClient } from "@/lib/api/api-client"

import type { BookingSummary, DashboardHeader, DashboardOverview } from "./types"

type BookingSummaryResponse = Omit<BookingSummary, "start" | "end"> & {
  startsAt: string
  endsAt: string
}

type DashboardOverviewResponse = Omit<DashboardOverview, "nextBooking"> & {
  nextBooking: BookingSummaryResponse | null
}

const toBookingSummary = ({ startsAt, endsAt, ...booking }: BookingSummaryResponse) => ({
  ...booking,
  start: new Date(startsAt),
  end: new Date(endsAt),
})

export async function getDashboardHeader() {
  const { data } = await apiClient.get<DashboardHeader>("/v1/dashboard/header")
  return data
}

export async function getDashboardOverview(): Promise<DashboardOverview> {
  const { data } = await apiClient.get<DashboardOverviewResponse>("/v1/dashboard/overview")
  return {
    ...data,
    nextBooking: data.nextBooking && toBookingSummary(data.nextBooking),
  }
}

/** Non-cancelled bookings starting in [from, to), earliest first. */
export async function getBookingSchedule(from: Date, to: Date): Promise<BookingSummary[]> {
  const { data } = await apiClient.get<BookingSummaryResponse[]>("/v1/bookings/schedule", {
    params: { from: from.toISOString(), to: to.toISOString() },
  })
  return data.map(toBookingSummary)
}
