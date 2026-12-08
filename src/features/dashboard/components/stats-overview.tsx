"use client"

import checkIcon from "@/assets/icons/dashboard/check.svg"
import heartIcon from "@/assets/icons/dashboard/heart.svg"
import messageIcon from "@/assets/icons/dashboard/message.svg"
import walletIcon from "@/assets/icons/dashboard/wallet.svg"
import { useNow } from "@/hooks/use-now"
import { formatRelativeDay, formatTime } from "@/lib/date"

import { useDashboardOverview } from "../hooks/use-dashboard-queries"
import type { BookingSummary, DashboardStat } from "../types"
import { StatGrid } from "./stat-grid"

const UNAVAILABLE = "–"

const describeNextBooking = (booking: BookingSummary | null, now: Date) =>
  booking
    ? `Next: ${formatRelativeDay(booking.start, now).toLowerCase()}, ${formatTime(booking.start)}`
    : "Nothing scheduled"

const pluralize = (count: number, word: string) => `${count} new ${word}${count === 1 ? "" : "s"}`

export function StatsOverview() {
  const now = useNow()
  const { data, isError } = useDashboardOverview()

  if (isError) {
    return <StatGrid stats={unavailableStats()} aria-label="Account summary" />
  }

  const stats: DashboardStat[] | null =
    data && now
      ? [
          {
            icon: walletIcon,
            label: "Upcoming bookings",
            value: data.upcomingBookings,
            hint: describeNextBooking(data.nextBooking, now),
          },
          {
            icon: checkIcon,
            label: "Active care requests",
            value: data.activeCareRequests,
            hint: pluralize(data.newApplicants, "applicant"),
          },
          {
            icon: heartIcon,
            label: "Saved professionals",
            value: data.savedProfessionals,
            hint: "Your trusted shortlist",
          },
          {
            icon: messageIcon,
            label: "Unread messages",
            value: data.unreadMessages,
            hint: "Stay in the loop",
          },
        ]
      : null

  return <StatGrid stats={stats} aria-label="Account summary" />
}

function unavailableStats(): DashboardStat[] {
  const hint = "Couldn't load right now"
  return [
    { icon: walletIcon, label: "Upcoming bookings", value: UNAVAILABLE, hint },
    {
      icon: checkIcon,
      label: "Active care requests",
      value: UNAVAILABLE,
      hint,
    },
    { icon: heartIcon, label: "Saved professionals", value: UNAVAILABLE, hint },
    { icon: messageIcon, label: "Unread messages", value: UNAVAILABLE, hint },
  ]
}
