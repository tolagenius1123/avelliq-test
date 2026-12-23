import { CalendarDays, ClipboardList, UserRound } from "lucide-react"

import type { UserRole } from "@/features/auth/types"
import { bookingDetailsHref } from "@/features/bookings/lib/routes"
import { careRequestHref } from "@/features/care-request/lib/routes"
import { jobDetailsHref } from "@/features/professional-dashboard/lib/routes"
import { getCategoryLabel } from "@/features/professionals/data/categories"
import { profileHref } from "@/features/professionals/lib/routes"
import { formatMonthDayYear, parseLocalDateTime } from "@/lib/date"

import type { SearchResultGroup, SearchResults } from "../types"

export function toResultGroups(
  { professionals, bookings, careRequests }: SearchResults,
  role: UserRole
): SearchResultGroup[] {
  const bookingHref = role === "PROFESSIONAL" ? jobDetailsHref : bookingDetailsHref

  const groups: SearchResultGroup[] = [
    {
      label: "Professionals",
      icon: UserRound,
      items: professionals.map((professional) => ({
        key: `professional-${professional.id}`,
        title: professional.name,
        description: `${professional.role} · ${getCategoryLabel(professional.serviceCategory)}`,
        href: profileHref(professional.id),
      })),
    },
    {
      label: "Bookings",
      icon: CalendarDays,
      items: bookings.map((booking) => ({
        key: `booking-${booking.id}`,
        title: booking.personName,
        description: [
          getCategoryLabel(booking.serviceCategory),
          formatMonthDayYear(new Date(booking.startsAt)),
          booking.isCancelled ? "Cancelled" : booking.id,
        ].join(" · "),
        href: bookingHref(booking.id),
      })),
    },
    {
      label: "Care requests",
      icon: ClipboardList,
      items: careRequests.map((request) => ({
        key: `care-request-${request.id}`,
        title: `${getCategoryLabel(request.serviceCategory)} in ${request.location}`,
        description: `Starts ${formatMonthDayYear(parseLocalDateTime(request.startDate))}`,
        href: careRequestHref(request.id),
      })),
    },
  ]

  return groups.filter(({ items }) => items.length > 0)
}
