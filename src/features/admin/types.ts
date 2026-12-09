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
  phone: string
  location: string
  type: UserType
  status: UserStatus
  joinedAt: Date
  lastActiveAt: Date
  bookings: { upcoming: number; completed: number; totalSpent: number }
  upcomingBooking: { service: string; startsAt: Date } | null
  activity: UserActivity[]
}

export type DateJoinedFilter = "all" | "7-days" | "30-days" | "90-days"

export interface UserFilters {
  query: string
  status: UserStatus | "all"
  joined: DateJoinedFilter
}
