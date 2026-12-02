import type { BookingStatus } from "@/features/bookings/types"
import type { ProfessionalPhoto } from "@/features/professionals/types"

export interface CareClient {
  id: string
  name: string
  photo?: ProfessionalPhoto
}

export type JobStatus = BookingStatus | "in-progress"

export interface Job {
  id: string
  client: CareClient
  service: string
  serviceDetail: string
  start: Date
  end: Date
  hours: number
  amount: number
  status: JobStatus
  address: string
  city: string
  notes: string
}

export interface BlockedTime {
  id: string
  start: Date
  end: Date
  isFullDay: boolean
}

export interface CareRequest {
  id: string
  client: CareClient
  service: string
  start: Date
  end: Date
  hours: number
  isNew: boolean
}

export type ActivityKind = "request" | "confirmed" | "message"

export interface Activity {
  id: string
  kind: ActivityKind
  title: string
  at: Date
}

export type TransactionStatus = "completed" | "pending"

export interface Transaction {
  id: string
  date: Date
  description: string
  amount: number
  status: TransactionStatus
}

export interface MonthlyEarning {
  month: string
  /** Null for months that have not happened yet, so the chart line stops instead of dropping to zero. */
  amount: number | null
}

export interface EarningsSummary {
  total: number
  pending: number
  paidOut: number
  bookings: number
  periodLabel: string
}
