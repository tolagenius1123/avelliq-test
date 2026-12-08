"use client"

import { useMemo } from "react"

import { useBookings } from "@/features/bookings/hooks/use-bookings"

import { toPayments } from "../lib/payments"

export function usePayments() {
  const { data, isError, refetch } = useBookings()
  const payments = useMemo(() => (data ? toPayments(data.bookings) : null), [data])

  return { now: data?.now ?? null, payments, isError, refetch }
}
