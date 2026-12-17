"use client"

import { cancelBooking } from "../api"
import { useBookingMutation } from "./use-booking-mutation"

interface CancelBooking {
  id: string
  refundExpected: boolean
}

export const useCancelBooking = () =>
  useBookingMutation({
    mutationFn: ({ id, refundExpected }: CancelBooking) => cancelBooking(id, refundExpected),
    describeSuccess: ({ refundedAt }) =>
      refundedAt
        ? "Your booking was cancelled and your refund is on its way."
        : "Your booking was cancelled.",
    errorMessage: "We couldn't cancel your booking. Please try again.",
  })
