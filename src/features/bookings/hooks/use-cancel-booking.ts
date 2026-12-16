"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { cancelBooking } from "../api"
import { refreshBookings } from "../lib/refresh-bookings"
import type { Booking } from "../types"
import { bookingKeys } from "./use-bookings"

interface CancelBooking {
  id: string
  refundExpected: boolean
}

export function useCancelBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, refundExpected }: CancelBooking) => cancelBooking(id, refundExpected),
    onSuccess: (cancelled) => {
      queryClient.setQueryData<Booking[]>(bookingKeys.list, (bookings) =>
        bookings?.map((booking) => (booking.id === cancelled.id ? cancelled : booking))
      )
      toast.success(
        cancelled.refundedAt
          ? "Your booking was cancelled and your refund is on its way."
          : "Your booking was cancelled."
      )
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "We couldn't cancel your booking. Please try again.")),
    onSettled: () => {
      void refreshBookings(queryClient)
    },
  })
}
