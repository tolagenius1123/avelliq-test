"use client"

import { useQueryClient } from "@tanstack/react-query"

import { findCareKeys } from "@/features/find-care/hooks/find-care-keys"
import { reviewKeys } from "@/features/reviews/hooks/review-keys"

import { reviewBooking, type ReviewInput } from "../api"
import { useBookingMutation } from "./use-booking-mutation"

export function useLeaveReview() {
  const queryClient = useQueryClient()

  return useBookingMutation({
    mutationFn: async ({ id, ...review }: ReviewInput & { id: string }) => {
      const booking = await reviewBooking(id, review)
      for (const queryKey of [findCareKeys.searches, findCareKeys.listings, reviewKeys.all]) {
        void queryClient.invalidateQueries({ queryKey })
      }
      return booking
    },
    describeSuccess: ({ professional }) => `Thanks for reviewing ${professional.shortName}.`,
    errorMessage: "We couldn't post your review. Please try again.",
  })
}
