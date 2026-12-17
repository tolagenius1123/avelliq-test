"use client"

import { formatTime, formatWeekdayMonthDay } from "@/lib/date"

import { rescheduleBooking } from "../api"
import { useBookingMutation } from "./use-booking-mutation"

interface RescheduleBooking {
  id: string
  start: Date
}

export const useRescheduleBooking = () =>
  useBookingMutation({
    mutationFn: ({ id, start }: RescheduleBooking) => rescheduleBooking(id, start),
    describeSuccess: ({ start }) =>
      `Your booking was moved to ${formatWeekdayMonthDay(start)} at ${formatTime(start)}.`,
    errorMessage: "We couldn't reschedule your booking. Please try again.",
  })
