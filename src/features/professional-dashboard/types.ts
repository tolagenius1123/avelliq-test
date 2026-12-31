import type { BookingStatus } from "@/features/bookings/types"
import type { CareCategorySlug, ProfessionalPhoto } from "@/features/professionals/types"
import type { TimeRange } from "@/lib/date"

export interface CareClient {
  id: string
  name: string
  photo?: ProfessionalPhoto
  /** Families are rated by the professionals who have worked for them. */
  rating?: number
  reviewCount?: number
  isVerified?: boolean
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
  payment: "unpaid" | "paid" | "refunded"
  status: JobStatus
  address: string
  city: string
  notes: string
}

export interface BlockedTime extends TimeRange {
  id: string
  isFullDay: boolean
}

/** Paid out replaces completed or cancelled once the money is sent. */
export type TransactionStatus = "completed" | "upcoming" | "cancelled" | "paid-out"

export type PayoutAccountStatus = "not-started" | "incomplete" | "in-review" | "ready" | "rejected"

export interface PayoutAccount {
  status: PayoutAccountStatus
  /** Earned from finished care and not paid out yet. */
  awaitingPayout: number
}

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

export interface EarningsTotals {
  amount: number
  /** The part of `amount` from late cancellations, which add no hours or bookings. */
  lateCancellationAmount: number
  hours: number
  bookings: number
}

export interface MonthlyEarningsTotals extends EarningsTotals {
  /** e.g. "2026-12". */
  month: string
}

export interface UpcomingEarnings {
  amount: number
  bookings: number
  nextStart: Date | null
}

export interface Earnings {
  /** This year and last year; months without earnings are left out. */
  months: MonthlyEarningsTotals[]
  upcoming: UpcomingEarnings
  transactions: Transaction[]
}

export type MembershipPlanId = "FREE" | "STANDARD" | "PREMIUM"

export interface MembershipPlan {
  id: MembershipPlanId
  name: string
  shortName: string
  tagline: string
  monthlyPrice: number
  features: string[]
  isRecommended?: boolean
}

export interface MembershipPayment {
  /** Doubles as the bill number shown on the receipt. */
  id: string
  paidAt: Date
  planId: MembershipPlanId
  amount: number
  receiptUrl: string | null
}

export interface PaymentCard {
  /** Stripe's name for the brand, e.g. "visa". */
  brand: string
  last4: string
  expiry: string
}

export interface Subscription {
  /** Ending subscriptions were cancelled but stay paid until `periodEnd`. */
  status: "active" | "past-due" | "ending"
  /** When the next payment is due, or the membership ends. */
  periodEnd: Date
  /** A cheaper plan takes over at `periodEnd`. */
  hasScheduledChange: boolean
  paymentMethod: PaymentCard | null
}

export interface Membership {
  plan: MembershipPlanId
  /** Null on the Free plan. */
  subscription: Subscription | null
}

export type ApplicationStatus = "PENDING_REVIEW" | "APPROVED" | "REJECTED"

/** The professional's own listing, as GET /v1/professionals/me/profile returns it. */
export interface ProfessionalListing {
  firstName: string
  lastName: string
  /** Null until the registration questionnaire names a service that Find Care lists. */
  serviceCategory: CareCategorySlug | null
  careType: string | null
  roleTitle: string
  hourlyRate: number | null
  experienceYears: number | null
  /** Weekday numbers as returned by Date.getDay(), where 0 is Sunday. */
  availableDays: number[]
  serviceArea: string
  headline: string
  tagline: string
  about: string
  likes: string
  dislikes: string
  pitch: string
  applicationStatus: ApplicationStatus
  isVerified: boolean
  isBackgroundChecked: boolean
  completion: {
    percent: number
    /** Every required field is filled; the profile then only needs an admin's approval. */
    hasRequiredFields: boolean
    /** Listed profiles are approved, complete and shown in clients' Find Care results. */
    isListed: boolean
    nextStep: string | null
  }
}

export type ProfessionalListingUpdate = Partial<
  Pick<
    ProfessionalListing,
    | "serviceCategory"
    | "careType"
    | "roleTitle"
    | "hourlyRate"
    | "experienceYears"
    | "availableDays"
    | "serviceArea"
    | "headline"
    | "tagline"
    | "about"
    | "likes"
    | "dislikes"
    | "pitch"
  >
>
