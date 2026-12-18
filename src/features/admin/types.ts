import type { LucideIcon } from "lucide-react"
import type { StaticImageData } from "next/image"

export type OverviewPeriod = "7-days" | "30-days" | "90-days" | "yearly"

export interface GrowthPoint {
  label: string
  users: number
  bookings: number
  revenue: number
}

export type ActivityKind = "booking" | "payment" | "registration" | "review" | "application"

export interface AdminActivity {
  id: string
  kind: ActivityKind
  /** Bold part of the message, such as an amount. */
  highlight?: string
  message: string
  at: Date
}

export interface TopService {
  name: string
  bookings: number
  share: number
  image: StaticImageData
  barClassName: string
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
  kind: "booking" | "verified" | "created"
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

export type ProfessionalAvailability = "available" | "not-listed"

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

export type AdminBookingStatus = "in-progress" | "pending" | "completed" | "cancelled"

export interface AdminBooking {
  id: string
  service: ServiceCategory
  client: string
  professional: string
  amount: number
  status: AdminBookingStatus
  bookedAt: Date
}

export type BookingMetrics = Record<AdminBookingStatus, number>

export interface BookingEvent {
  bookingId: string
  status: AdminBookingStatus
  at: Date
  syncedAt: Date
}

export type BookingFilters = DateFilters<AdminBookingStatus>

export type PaymentStatus = "paid" | "pending" | "refunded" | "failed"

export interface AdminPayment {
  id: string
  bookingId: string
  client: string
  professional: string
  service: ServiceCategory
  card: { brand: string; last4: string }
  amount: number
  status: PaymentStatus
  createdAt: Date
  updatedAt: Date
}

export type PaymentFilters = DateFilters<PaymentStatus>

export type ReviewStatus = "published" | "flagged" | "hidden"

export interface AdminReview {
  id: string
  bookingId: string
  service: ServiceCategory
  text: string
  rating: number
  client: string
  professional: string
  status: ReviewStatus
  submittedAt: Date
}

export interface ReviewMetrics {
  averageRating: number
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
  grossValue: number
}

/** One 30-day reporting window, with booking volume split into equal buckets. */
export interface ReportPeriod {
  id: string
  start: Date
  end: Date
  bookingVolume: number[]
  outcomes: Record<AdminBookingStatus, number>
  services: ServicePerformance[]
  averageRating: number
}
