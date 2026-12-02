"use client"

import checkIcon from "@/assets/icons/dashboard/check.svg"
import heartIcon from "@/assets/icons/dashboard/heart.svg"
import messageIcon from "@/assets/icons/dashboard/message.svg"
import walletIcon from "@/assets/icons/dashboard/wallet.svg"
import { useBookings } from "@/features/bookings/hooks/use-bookings"
import type { Booking } from "@/features/bookings/types"
import { useConversations } from "@/features/messages/hooks/use-conversations"
import { formatRelativeDay, formatTime } from "@/lib/date"

import { ACCOUNT_SUMMARY } from "../data/mock"
import type { DashboardStat } from "../types"
import { StatGrid } from "./stat-grid"

const describeNextBooking = (booking: Booking | undefined, now: Date) =>
  booking
    ? `Next: ${formatRelativeDay(booking.start, now).toLowerCase()}, ${formatTime(booking.start)}`
    : "Nothing scheduled"

export function StatsOverview() {
  const data = useBookings()
  const messages = useConversations()
  const { activeCareRequests, newApplicants, savedProfessionals } = ACCOUNT_SUMMARY

  const stats: DashboardStat[] | null = data
    ? [
        {
          icon: walletIcon,
          label: "Upcoming bookings",
          value: data.upcoming.length,
          hint: describeNextBooking(data.next, data.now),
        },
        {
          icon: checkIcon,
          label: "Active care requests",
          value: activeCareRequests,
          hint: `${newApplicants} new applicants`,
        },
        {
          icon: heartIcon,
          label: "Saved professionals",
          value: savedProfessionals,
          hint: "Your trusted shortlist",
        },
        {
          icon: messageIcon,
          label: "Unread messages",
          value: messages?.unreadTotal ?? 0,
          hint: "Stay in the loop",
        },
      ]
    : null

  return <StatGrid stats={stats} aria-label="Account summary" />
}
