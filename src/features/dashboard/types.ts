import type { LucideIcon } from "lucide-react"
import type { StaticImageData } from "next/image"

import type { CareCategorySlug } from "@/features/professionals/types"

export interface DashboardUser {
  firstName: string
  fullName: string
  location: string
  avatar: StaticImageData
  unreadNotifications: number
}

export interface DashboardNavItem {
  title: string
  icon: LucideIcon
  href?: string
}

export interface DashboardNavSection {
  label?: string
  items: DashboardNavItem[]
}

export interface DashboardNavigation {
  /** Only matched exactly, so it is not active on every nested page. */
  rootHref: string
  sections: DashboardNavSection[]
  showHelpCard?: boolean
}

export interface DashboardStat {
  icon: StaticImageData | LucideIcon
  label: string
  /** Counts are padded to two digits; preformatted values such as amounts are shown as given. */
  value: number | string
  hint?: string
  /** Percentage change against the previous period, shown beside the value. */
  trend?: number
}

export interface DashboardHeader {
  fullName: string
  firstName: string
  /** A professional's "City, ST", or the city an older client account has; null otherwise. */
  location: string | null
  unreadNotifications: number
}

export type BookingSummaryStatus = "pending" | "confirmed" | "completed" | "cancelled"

/** A booking as the dashboard API returns it, with its times parsed. */
export interface BookingSummary {
  id: string
  status: BookingSummaryStatus
  serviceCategory: CareCategorySlug
  serviceDetail: string
  location: string
  start: Date
  end: Date
  professional: {
    id: string
    fullName: string
    firstName: string
    photoUrl: string | null
  }
}

export interface DashboardOverview {
  upcomingBookings: number
  nextBooking: BookingSummary | null
  activeCareRequests: number
  newApplicants: number
  savedProfessionals: number
  unreadMessages: number
}
