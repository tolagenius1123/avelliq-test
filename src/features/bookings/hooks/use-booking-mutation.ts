"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { refreshBookings } from "../lib/refresh-bookings"
import type { Booking } from "../types"
import { bookingKeys } from "./use-bookings"

interface BookingMutationOptions<Variables> {
  mutationFn: (variables: Variables) => Promise<Booking>
  describeSuccess: (booking: Booking) => string
  errorMessage: string
}

/** Changes one booking and shows the server's version everywhere at once. */
export function useBookingMutation<Variables>({
  mutationFn,
  describeSuccess,
  errorMessage,
}: BookingMutationOptions<Variables>) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: (updated) => {
      queryClient.setQueryData<Booking[]>(bookingKeys.list, (bookings) =>
        bookings?.map((booking) => (booking.id === updated.id ? updated : booking))
      )
      toast.success(describeSuccess(updated))
    },
    onError: (error) => toast.error(getApiErrorMessage(error, errorMessage)),
    onSettled: () => {
      void refreshBookings(queryClient)
    },
  })
}
