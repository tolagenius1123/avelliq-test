import type { AdminPayment, PaymentStatus } from "../types"
import { MOCK_BOOKINGS } from "./mock-bookings"
import { centralTime } from "./sample-clock"

type PaymentRow = [
  number: number,
  booking: number,
  brand: string,
  last4: string,
  status: PaymentStatus,
  updatedAt: string,
]

const ROWS: PaymentRow[] = [
  [1088, 12580, "Visa", "4242", "paid", "2026-11-19 10:32"],
  [1087, 12579, "Mastercard", "5521", "pending", "2026-11-19 10:24"],
  [1086, 12578, "Visa", "0198", "pending", "2026-11-19 10:09"],
  [1085, 12577, "Visa", "3906", "refunded", "2026-11-19 10:02"],
  [1084, 12576, "Mastercard", "1044", "failed", "2026-11-19 09:37"],
  [1083, 12575, "Visa", "7012", "paid", "2026-11-19 08:46"],
  [1082, 12574, "Visa", "4242", "paid", "2026-11-18 17:19"],
  [1081, 12573, "Visa", "8830", "paid", "2026-11-18 16:33"],
]

export const MOCK_PAYMENTS: AdminPayment[] = ROWS.flatMap(
  ([number, bookingNumber, brand, last4, status, updatedAt]) => {
    const booking = MOCK_BOOKINGS.find(({ id }) => id === `BK-${bookingNumber}`)
    if (!booking) return []

    const { id: bookingId, client, professional, service, amount, bookedAt } = booking
    return {
      id: `PAY-${number}`,
      bookingId,
      client,
      professional,
      service,
      card: { brand, last4 },
      amount,
      status,
      createdAt: bookedAt,
      updatedAt: centralTime(updatedAt),
    }
  }
)
