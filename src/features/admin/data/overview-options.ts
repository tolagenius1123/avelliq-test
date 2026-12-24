import { CalendarDays, ChartNoAxesColumn, UserPlus, UsersRound } from "lucide-react"

import { ROUTES } from "@/config/site"

import type { OverviewPeriod, QuickAction } from "../types"

export const STAT_PERIODS: { value: OverviewPeriod; label: string }[] = [
  { value: "7-days", label: "Last 7 Days" },
  { value: "30-days", label: "Last 30 Days" },
  { value: "90-days", label: "Last 90 Days" },
  { value: "yearly", label: "Last 12 Months" },
]

export const CHART_PERIODS: { value: OverviewPeriod; label: string }[] = [
  { value: "7-days", label: "7 Days" },
  { value: "30-days", label: "30 Days" },
  { value: "90-days", label: "90 Days" },
  { value: "yearly", label: "Yearly" },
]

/** Items without an href are screens that have not been designed yet. */
export const QUICK_ACTIONS: QuickAction[] = [
  { label: "Add Professional", icon: UserPlus, primary: true },
  { label: "Manage Users", icon: UsersRound, href: ROUTES.adminUsers },
  { label: "View Bookings", icon: CalendarDays, href: ROUTES.adminBookings },
  { label: "View Report", icon: ChartNoAxesColumn, href: ROUTES.adminReports },
]
