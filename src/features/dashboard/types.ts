import type { LucideIcon } from "lucide-react"
import type { StaticImageData } from "next/image"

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
}

export interface DashboardStat {
  icon: StaticImageData | LucideIcon
  label: string
  /** Counts are padded to two digits; preformatted values such as amounts are shown as given. */
  value: number | string
  hint: string
}
