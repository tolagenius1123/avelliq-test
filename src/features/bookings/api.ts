import { getCategoryLabel } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { toReview, type ReviewResponse } from "@/features/reviews/lib/to-review"
import { apiClient } from "@/lib/api/api-client"

import { getLocalTimeZone } from "./lib/time-zone"
import type { Booking, BookingCare, BookingPrice, BookingStatus, CreateBookingInput } from "./types"

interface BookingResponse {
  id: string
  status: BookingStatus
  serviceCategory: CareCategorySlug
  serviceDetail: string
  location: string
  startsAt: string
  endsAt: string
  professional: { id: string; fullName: string; firstName: string }
  care: BookingCare
  price: BookingPrice
  paymentLabel: string
  paidAt: string | null
  refundedAt: string | null
  refundableUntil: string | null
  reschedulableUntil: string
  review: ReviewResponse | null
}

export interface ReviewInput {
  rating: number
  comment: string
}

interface CreateBookingResponse {
  booking: BookingResponse
  paymentClientSecret: string | null
}

const BOOKINGS_PATH = "/v1/bookings"

const toDate = (value: string | null) => (value ? new Date(value) : null)

const toBooking = ({
  startsAt,
  endsAt,
  serviceCategory,
  professional,
  paidAt,
  refundedAt,
  refundableUntil,
  reschedulableUntil,
  review,
  ...booking
}: BookingResponse): Booking => ({
  ...booking,
  paidAt: toDate(paidAt),
  refundedAt: toDate(refundedAt),
  refundableUntil: toDate(refundableUntil),
  reschedulableUntil: new Date(reschedulableUntil),
  review: review && toReview(review),
  service: getCategoryLabel(serviceCategory),
  start: new Date(startsAt),
  end: new Date(endsAt),
  professional: {
    id: professional.id,
    name: professional.fullName,
    shortName: professional.firstName,
    category: serviceCategory,
    role: booking.serviceDetail,
  },
})

export async function listBookings() {
  const { data } = await apiClient.get<BookingResponse[]>(BOOKINGS_PATH)
  return data.map(toBooking)
}

/** Charges the card behind the confirmation token. A client secret means 3D Secure is still needed. */
export async function createBooking(input: CreateBookingInput) {
  const { data } = await apiClient.post<CreateBookingResponse>(BOOKINGS_PATH, input)
  return { booking: toBooking(data.booking), paymentClientSecret: data.paymentClientSecret }
}

export async function syncBookingPayment(reference: string) {
  const { data } = await apiClient.post<BookingResponse>(
    `${BOOKINGS_PATH}/${encodeURIComponent(reference)}/payment/sync`
  )
  return toBooking(data)
}

/** Fails when a refund was expected but the free cancellation period has ended. */
export async function cancelBooking(reference: string, refundExpected: boolean) {
  const { data } = await apiClient.post<BookingResponse>(
    `${BOOKINGS_PATH}/${encodeURIComponent(reference)}/cancel`,
    { refundExpected }
  )
  return toBooking(data)
}

/** The length and price stay the same, so only the new start is sent. */
export async function rescheduleBooking(reference: string, start: Date) {
  const { data } = await apiClient.post<BookingResponse>(
    `${BOOKINGS_PATH}/${encodeURIComponent(reference)}/reschedule`,
    { startsAt: start.toISOString(), timeZone: getLocalTimeZone(start).id }
  )
  return toBooking(data)
}

/** Only paid bookings have one; refunded bookings keep theirs, marked as refunded. */
export async function getReceiptPdf(reference: string) {
  const { data } = await apiClient.get<Blob>(
    `${BOOKINGS_PATH}/${encodeURIComponent(reference)}/receipt`,
    { responseType: "blob" }
  )
  return data
}

/** One review per booking, once the care has ended. */
export async function reviewBooking(reference: string, review: ReviewInput) {
  const { data } = await apiClient.post<BookingResponse>(
    `${BOOKINGS_PATH}/${encodeURIComponent(reference)}/review`,
    review
  )
  return toBooking(data)
}
