import type { BookingProfessional } from "@/features/bookings/types"

export interface Payment {
  /** The booking reference, which doubles as the transaction id. */
  id: string
  paidAt: Date
  refundedAt: Date | null
  amount: number
  service: string
  serviceDetail: string
  hours: number
  professional: BookingProfessional
  method: string
}

export type PaymentPeriod = "all" | "this-month" | "last-month" | "last-6-months" | "last-12-months"
