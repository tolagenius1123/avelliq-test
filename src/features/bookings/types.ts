import type { Professional } from "@/features/professionals/types"
import type { Review } from "@/features/reviews/types"

export type BookingStatus = "confirmed" | "pending" | "completed" | "cancelled"

export interface BookingPrice {
  hours: number
  hourlyRate: number
  care: number
  serviceFee: number
  total: number
}

export interface BookingCare {
  recipient: string
  address: string
  city: string
  zipCode: string
  contactName: string
  contactPhone: string
  notes: string
}

export type BookingProfessional = Pick<
  Professional,
  "id" | "name" | "shortName" | "category" | "role" | "photo"
> &
  /** Known when booking from a listing; the bookings API leaves it out. */
  Partial<Pick<Professional, "rating" | "reviewCount">>

export interface Booking {
  /** The booking reference, e.g. "AV-261208-7KQ2". */
  id: string
  professional: BookingProfessional
  service: string
  serviceDetail: string
  location: string
  status: BookingStatus
  start: Date
  end: Date
  care: BookingCare
  price: BookingPrice
  paymentLabel: string
  paidAt: Date | null
  /** Set when the whole payment was returned. */
  refundedAt: Date | null
  /** Cancelling up to this time returns the whole payment; null when nothing was charged. */
  refundableUntil: Date | null
  /** The booking can move to another date or time up to this point. */
  reschedulableUntil: Date
  /** Null until the client leaves one. */
  review: Review | null
}

export interface CreateBookingInput {
  professionalId: string
  startsAt: string
  endsAt: string
  timeZone: string
  care: BookingCare
  confirmationTokenId: string
}
