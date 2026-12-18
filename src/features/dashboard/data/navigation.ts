import {
  BriefcaseBusiness,
  Calendar,
  CalendarDays,
  ChartNoAxesColumn,
  CircleHelp,
  ClipboardPlus,
  CreditCard,
  FileText,
  LayoutGrid,
  Layers,
  MessageSquareMore,
  Newspaper,
  Search,
  Settings,
  Star,
  UserRound,
  UsersRound,
  WalletCards,
} from "lucide-react"

import { ROUTES } from "@/config/site"

import type { DashboardNavigation } from "../types"

const CLIENT_NAVIGATION: DashboardNavigation = {
  rootHref: ROUTES.dashboard,
  sections: [
    {
      items: [
        { title: "Dashboard", icon: LayoutGrid, href: ROUTES.dashboard },
        { title: "Find Care", icon: Search, href: ROUTES.findCare },
        { title: "Care Requests", icon: ClipboardPlus, href: ROUTES.careRequests },
        { title: "My bookings", icon: Calendar, href: ROUTES.bookings },
        { title: "Message", icon: MessageSquareMore, href: ROUTES.messages },
      ],
    },
    {
      label: "Report",
      items: [
        { title: "Payment", icon: CreditCard, href: ROUTES.payments },
        { title: "Settings", icon: Settings, href: ROUTES.settings },
        { title: "Help & Support", icon: CircleHelp, href: ROUTES.help },
      ],
    },
  ],
}

const PROFESSIONAL_NAVIGATION: DashboardNavigation = {
  rootHref: ROUTES.professionalDashboard,
  sections: [
    {
      items: [
        {
          title: "Dashboard",
          icon: LayoutGrid,
          href: ROUTES.professionalDashboard,
        },
        {
          title: "My profile",
          icon: UserRound,
          href: ROUTES.professionalProfile,
        },
        {
          title: "My bookings",
          icon: Calendar,
          href: ROUTES.professionalBookings,
        },
        {
          title: "Calendar",
          icon: CalendarDays,
          href: ROUTES.professionalCalendar,
        },
        {
          title: "Care Request",
          icon: ClipboardPlus,
          href: ROUTES.professionalCareRequests,
        },
        {
          title: "Message",
          icon: MessageSquareMore,
          href: ROUTES.professionalMessages,
        },
      ],
    },
    {
      label: "Finance & Support",
      items: [
        {
          title: "Earnings",
          icon: CreditCard,
          href: ROUTES.professionalEarnings,
        },
        {
          title: "Membership",
          icon: WalletCards,
          href: ROUTES.professionalMembership,
        },
        { title: "Reviews", icon: Star, href: ROUTES.professionalReviews },
        {
          title: "Settings",
          icon: Settings,
          href: ROUTES.professionalSettings,
        },
        {
          title: "Help & Support",
          icon: CircleHelp,
          href: ROUTES.professionalHelp,
        },
      ],
    },
  ],
}

const ADMIN_NAVIGATION: DashboardNavigation = {
  rootHref: ROUTES.adminDashboard,
  showHelpCard: false,
  sections: [
    {
      items: [
        { title: "Dashboard", icon: LayoutGrid, href: ROUTES.adminDashboard },
        { title: "Users", icon: UsersRound, href: ROUTES.adminUsers },
        { title: "Professionals", icon: BriefcaseBusiness, href: ROUTES.adminProfessionals },
        { title: "Bookings", icon: Calendar, href: ROUTES.adminBookings },
      ],
    },
    {
      label: "Finance & Support",
      items: [
        { title: "Payments", icon: CreditCard, href: ROUTES.adminPayments },
        { title: "Reviews", icon: Newspaper, href: ROUTES.adminReviews },
        { title: "Services", icon: Layers, href: ROUTES.adminServices },
        { title: "Reports", icon: ChartNoAxesColumn, href: ROUTES.adminReports },
        { title: "Contents", icon: FileText, href: ROUTES.adminContents },
        { title: "Settings", icon: Settings, href: ROUTES.adminSettings },
      ],
    },
  ],
}

export const DASHBOARD_NAVIGATION = {
  client: CLIENT_NAVIGATION,
  professional: PROFESSIONAL_NAVIGATION,
  admin: ADMIN_NAVIGATION,
} satisfies Record<string, DashboardNavigation>

/** Passed from server layouts by key, because the icon components cannot cross into client components. */
export type DashboardNavigationKey = keyof typeof DASHBOARD_NAVIGATION
