import { CalendarDays, ChartNoAxesColumn, UserPlus, UsersRound } from "lucide-react"

import childcareImage from "@/assets/images/services/childcare-detail.png"
import houseSittingImage from "@/assets/images/services/house-sitting-detail.jpg"
import housekeepingImage from "@/assets/images/services/housekeeping-detail.jpg"
import seniorCareImage from "@/assets/images/services/senior-care-detail.jpg"
import { ROUTES } from "@/config/site"

import type { AdminActivity, GrowthPoint, OverviewPeriod, QuickAction, TopService } from "../types"

const MINUTE_MS = 60_000

export const ADMIN_PROFILE = { firstName: "Toyosi", fullName: "Toyosi" }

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

export interface OverviewTotals {
  users: number
  professionals: number
  bookings: number
  revenue: number
  /** Percentage change against the previous period, in the same order. */
  trends: [number, number, number, number]
}

export const OVERVIEW_TOTALS: Record<OverviewPeriod, OverviewTotals> = {
  "7-days": {
    users: 15_750,
    professionals: 2_340,
    bookings: 2_910,
    revenue: 5_120,
    trends: [3, 2, 4, 5],
  },
  "30-days": {
    users: 15_750,
    professionals: 2_340,
    bookings: 12_580,
    revenue: 21_850,
    trends: [12, 8, 12, 12],
  },
  "90-days": {
    users: 15_750,
    professionals: 2_340,
    bookings: 36_420,
    revenue: 64_300,
    trends: [21, 15, 18, 19],
  },
  yearly: {
    users: 15_750,
    professionals: 2_340,
    bookings: 141_200,
    revenue: 248_900,
    trends: [64, 47, 58, 61],
  },
}

const series = (labels: string[], users: number[], bookings: number[], revenue: number[]) =>
  labels.map<GrowthPoint>((label, index) => ({
    label,
    users: users[index],
    bookings: bookings[index],
    revenue: revenue[index],
  }))

export const PLATFORM_GROWTH: Record<OverviewPeriod, GrowthPoint[]> = {
  "7-days": series(
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    [15_420, 15_480, 15_530, 15_590, 15_640, 15_700, 15_750],
    [390, 420, 405, 450, 470, 395, 380],
    [690, 740, 710, 790, 820, 700, 670]
  ),
  "30-days": series(
    ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5"],
    [14_900, 15_120, 15_340, 15_560, 15_750],
    [2_380, 2_510, 2_460, 2_640, 2_590],
    [4_150, 4_390, 4_300, 4_610, 4_400]
  ),
  "90-days": series(
    ["Sep", "Oct", "Nov"],
    [13_200, 14_450, 15_750],
    [11_300, 12_540, 12_580],
    [19_700, 22_750, 21_850]
  ),
  yearly: series(
    ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    [9_600, 10_800, 11_900, 13_200, 14_450, 15_750],
    [5_200, 6_900, 8_400, 11_300, 12_540, 12_580],
    [8_800, 11_900, 14_600, 19_700, 22_750, 21_850]
  ),
}

/** Items without an href are screens that have not been designed yet. */
export const QUICK_ACTIONS: QuickAction[] = [
  { label: "Add Professional", icon: UserPlus, primary: true },
  { label: "Manage Users", icon: UsersRound, href: ROUTES.adminUsers },
  { label: "View Bookings", icon: CalendarDays, href: ROUTES.adminBookings },
  { label: "View Report", icon: ChartNoAxesColumn, href: ROUTES.adminReports },
]

export const TOP_SERVICES: TopService[] = [
  {
    name: "Housekeeping Service",
    bookings: 3_240,
    share: 26,
    image: housekeepingImage,
    barClassName: "bg-primary",
  },
  {
    name: "Child Care Service",
    bookings: 2_820,
    share: 22,
    image: childcareImage,
    barClassName: "bg-support",
  },
  {
    name: "House Sitting",
    bookings: 2_150,
    share: 17,
    image: houseSittingImage,
    barClassName: "bg-info",
  },
  {
    name: "Senior Care Service",
    bookings: 1_850,
    share: 15,
    image: seniorCareImage,
    barClassName: "bg-warning",
  },
]

export function createMockAdminActivity(now: Date): AdminActivity[] {
  const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * MINUTE_MS)

  return [
    {
      id: "activity-1",
      kind: "booking",
      message: "New booking for housekeeping service by Sarah Mitchell",
      at: minutesAgo(2),
    },
    {
      id: "activity-2",
      kind: "payment",
      message: "Payment received:",
      highlight: "$150",
      at: minutesAgo(9),
    },
    {
      id: "activity-3",
      kind: "registration",
      message: "New user registered: David Miller",
      at: minutesAgo(26),
    },
    {
      id: "activity-4",
      kind: "review",
      message: "New review: 5 stars from Kyela",
      at: minutesAgo(48),
    },
    {
      id: "activity-5",
      kind: "application",
      message: "New professional application: Eneoma Adebayo",
      at: minutesAgo(95),
    },
  ]
}
