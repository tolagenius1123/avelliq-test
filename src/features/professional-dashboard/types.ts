import type { BookingStatus } from "@/features/bookings/types"
import type { CareCategorySlug, ProfessionalPhoto } from "@/features/professionals/types"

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

export type CareRequestStatus = "pending" | "accepted" | "declined" | "expired"

export interface CareRequest {
  id: string
  client: CareClient
  service: string
  serviceDetail: string
  /** Who or what the care is for, such as "2 children". */
  careFor: string
  start: Date
  end: Date
  hours: number
  hourlyRate: number
  distanceMiles: number
  city: string
  description: string
  status: CareRequestStatus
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

export type MembershipPlanId = "free" | "standard" | "premium"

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
}

export interface PaymentCard {
  brand: string
  last4: string
  expiry: string
}

export interface Subscription {
  planId: MembershipPlanId
  status: "active" | "cancelled"
  billingFrequency: string
  nextBillingDate: Date
  paymentMethod: PaymentCard
}

export type StarRatingValue = 1 | 2 | 3 | 4 | 5

export interface Review {
  id: string
  client: CareClient
  rating: StarRatingValue
  comment: string
  service: string
  serviceDetail: string
  jobReference: string
  reviewedAt: Date
}

export type ApplicationStatus = "PENDING_REVIEW" | "APPROVED" | "REJECTED"

/** The professional's own listing, as GET /v1/professionals/me/profile returns it. */
export interface ProfessionalListing {
  firstName: string
  lastName: string
  serviceCategory: CareCategorySlug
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
    /** Listed profiles appear in clients' Find Care results. */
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
