import type { LucideIcon } from "lucide-react"
import type { StaticImageData } from "next/image"

import type { Review } from "@/features/reviews/types"

export type OverviewPeriod = "7-days" | "30-days" | "90-days" | "yearly"

export interface GrowthPoint {
  /** The first day of the day, week or month, e.g. "2026-12-01". */
  start: string
  users: number
  bookings: number
  revenue: number
}

export interface OverviewTotal {
  value: number
  /** Percentage change against the previous period; null when there is nothing to compare with. */
  change: number | null
}

export interface OverviewTotals {
  users: OverviewTotal
  professionals: OverviewTotal
  bookings: OverviewTotal
  revenue: OverviewTotal
}

/** `status` is where the booking, payment, account or review stands now. */
export type AdminActivity = {
  id: string
  /** The person behind the event: the client, or the professional who applied. */
  name: string
  at: Date
} & (
  | { kind: "booking"; service: ServiceCategory; status: AdminBookingStatus }
  | { kind: "payment"; amount: number; status: "paid" | "refunded" }
  | { kind: "registration"; status: UserStatus }
  | { kind: "application"; status: VerificationStatus }
  | { kind: "review"; rating: number; status: ReviewStatus }
)

export interface TopService {
  service: ServiceCategory
  bookings: number
  /** Whole percentage of all bookings. */
  share: number
}

export interface QuickAction {
  label: string
  icon: LucideIcon
  href?: string
  primary?: boolean
}

export interface AdminPage<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export type UserType = "client" | "professional"

export type UserStatus = "active" | "pending" | "suspended"

export interface UserActivity {
  id: string
  kind: "booking" | "verified" | "created" | "suspended"
  label: string
  at: Date
}

export interface AdminUser {
  id: string
  accountId: string
  name: string
  email: string
  isEmailVerified: boolean
  type: UserType
  status: UserStatus
  joinedAt: Date
}

export interface AdminUserDetail extends AdminUser {
  phone: string
  location: string
  lastActiveAt: Date | null
  bookings: { upcoming: number; completed: number; totalCents: number }
  upcomingBooking: { service: string; startsAt: Date } | null
  activity: UserActivity[]
}

/** The account a suspend or reactivate prompt is about. */
export interface SuspensionTarget {
  id: string
  name: string
  type: UserType
  isSuspended: boolean
}

export interface UserMetrics {
  total: number
  active: number
  newThisMonth: number
  suspended: number
}

export type DateJoinedFilter = "all" | "7-days" | "30-days" | "90-days"

export interface UserFilters {
  query: string
  status: UserStatus | "all"
  joined: DateJoinedFilter
}

/** Mirrors the server's SERVICE_CATEGORIES (avelliq-server/src/auth/professional-options.ts). */
export type ServiceCategory =
  "childcare" | "housekeeping" | "house-sitters" | "senior-care" | "concierge" | "pet-care"

export type VerificationStatus = "verified" | "pending-review" | "action-required"

export type ProfessionalAvailability = "available" | "not-listed" | "suspended"

export type CredentialKind = "email" | "background-check" | "qualification"

export type CredentialStatus = "verified" | "awaiting-review" | "rejected"

export interface ProfessionalCredential {
  kind: CredentialKind
  status: CredentialStatus
  /** When it was verified, or submitted while it waits; null when that time is not recorded. */
  at: Date | null
}

export interface ProfessionalActivity {
  id: string
  kind: "verified" | "submitted" | "created"
  label: string
  at: Date
}

export interface AdminProfessional {
  id: string
  name: string
  email: string
  /** Null until the professional's registration names a service that Find Care lists. */
  service: ServiceCategory | null
  serviceArea: string
  verification: VerificationStatus
  availability: ProfessionalAvailability
  joinedAt: Date
}

export interface AdminProfessionalDetail extends AdminProfessional {
  credentials: ProfessionalCredential[]
  activity: ProfessionalActivity[]
}

export interface ProfessionalMetrics {
  total: number
  verified: number
  pendingReview: number
  actionRequired: number
}

export type VerificationFilter = VerificationStatus | "needs-attention" | "all"

export interface ProfessionalFilters {
  query: string
  service: ServiceCategory | "all"
  verification: VerificationFilter
}

export interface DateFilters<TStatus extends string> {
  query: string
  status: TStatus | "all"
  date: DateJoinedFilter
}

export type AdminBookingStatus = "upcoming" | "in-progress" | "completed" | "cancelled"

export interface AdminBooking {
  id: string
  service: ServiceCategory
  client: string
  professional: string
  amount: number
  status: AdminBookingStatus
  bookedAt: Date
}

export interface AdminBookingDetail extends AdminBooking {
  serviceDetail: string
  location: string
  startsAt: Date
  endsAt: Date
  hours: number
  hourlyRate: number
  careAmount: number
  serviceFee: number
  /** For example "Visa ending in 4242"; empty when no card was charged. */
  paymentMethod: string
  paidAt: Date | null
  refundedAt: Date | null
}

export interface BookingEvent {
  bookingId: string
  kind: "booked" | "cancelled"
  at: Date
}

export interface BookingMetrics {
  upcoming: number
  inProgress: number
  completed: number
  cancelled: number
  latestEvent: BookingEvent | null
}

export type BookingFilters = DateFilters<AdminBookingStatus>

export type PaymentStatus = "paid" | "pending" | "refunded" | "failed"

/** Each booking has one payment, so `id` is the booking's ID. */
export interface AdminPayment {
  id: string
  client: string
  professional: string
  service: ServiceCategory
  /** For example "Visa ending in 4242"; empty until a card is known. */
  method: string
  /** Finds the payment in the Stripe dashboard. */
  stripePaymentId: string | null
  amount: number
  status: PaymentStatus
  createdAt: Date
  paidAt: Date | null
  refundedAt: Date | null
  failedAt: Date | null
}

export interface PaymentMetrics {
  collected: number
  pending: number
  refunded: number
  failedCount: number
}

export type PaymentFilters = DateFilters<PaymentStatus>

export type ReviewStatus = "published" | "flagged" | "hidden"

export interface AdminReview extends Review {
  bookingId: string
  service: ServiceCategory
  client: string
  professional: string
  status: ReviewStatus
  /** Why the professional reported it; kept after an admin decides. */
  report: { reason: string; at: Date } | null
  /** When an admin last kept, hid or restored it. */
  moderatedAt: Date | null
}

export interface ReviewMetrics {
  /** Null until there is a review that isn't hidden. */
  averageRating: number | null
  total: number
  flagged: number
  hidden: number
}

export type RatingFilter = "all" | "5" | "4" | "3" | "2" | "1"

export interface ReviewFilters {
  query: string
  rating: RatingFilter
  status: ReviewStatus | "all"
}

export type ServiceStatus = "active" | "inactive"

export interface AdminService {
  id: ServiceCategory
  name: string
  services: string
  image: StaticImageData
  status: ServiceStatus
  addedAt: Date
  bookings: number
}

export interface ServiceMetrics {
  total: number
  active: number
  inactive: number
  categories: number
}

export type ServiceFilters = DateFilters<ServiceStatus>

export type ContentType = "website-page" | "help-article" | "announcement"

export type ContentStatus = "published" | "scheduled" | "draft"

export interface AdminContent {
  id: string
  title: string
  path: string
  type: ContentType
  status: ContentStatus
  updatedAt: Date
  /** In the future for scheduled content; null until a draft is given one. */
  publishAt: Date | null
}

export interface ContentFilters {
  query: string
  type: ContentType | "all"
  status: ContentStatus | "all"
}

export interface ServicePerformance {
  service: ServiceCategory
  bookings: number
  /** Everything clients paid, including anything refunded since. */
  grossValue: number
}

/** One 30-day reporting window, with booking volume split into equal buckets. */
export interface ReportPeriod {
  start: Date
  end: Date
  bookingVolume: number[]
  outcomes: Record<AdminBookingStatus, number>
  services: ServicePerformance[]
  /** Null when no reviews were left in the period. */
  averageRating: number | null
}

export interface AdminReport {
  current: ReportPeriod
  prior: ReportPeriod
}

export type ApplicationDecision = "approved" | "rejected"
