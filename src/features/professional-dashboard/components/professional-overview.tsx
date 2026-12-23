"use client"

import { CalendarDays, Clock, Star, Wallet } from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { formatRating } from "@/features/professionals/lib/format"
import { useRatingSummary } from "@/features/reviews/hooks/use-received-reviews"
import { formatCurrency } from "@/lib/currency"
import { formatMonthDayYear } from "@/lib/date"

import { useBlockedTimes } from "../hooks/use-blocked-times"
import { useEarnings } from "../hooks/use-earnings"
import { useProfessionalActivity } from "../hooks/use-professional-activity"
import { useProfessionalCareRequests } from "../hooks/use-professional-care-requests"
import { useProfessionalSchedule } from "../hooks/use-professional-schedule"
import { sumEarnings } from "../lib/earnings"
import { CareRequestsCard } from "./care-requests-card"
import { GrowBusinessCard } from "./grow-business-card"
import { JobsLoadError } from "./jobs-load-error"
import { ProfessionalWelcomeBanner } from "./professional-welcome-banner"
import { ProfileCompletionCard } from "./profile-completion-card"
import { ProfileDetailsCard } from "./profile-details-card"
import { ProfileSummaryCard } from "./profile-summary-card"
import { RecentActivityCard } from "./recent-activity-card"
import { ScheduleSnapshotCard } from "./schedule-snapshot-card"
import { UpcomingJobsCard } from "./upcoming-jobs-card"

export function ProfessionalOverview() {
  const { data: schedule, isError, refetch } = useProfessionalSchedule()
  const { data: blockedTimes = [] } = useBlockedTimes()
  const activity = useProfessionalActivity()
  const { data: openRequests } = useProfessionalCareRequests("open")
  const { data: ratings } = useRatingSummary()
  const { data: earnings } = useEarnings()

  const stats: DashboardStat[] | null =
    schedule && activity
      ? [
          {
            icon: CalendarDays,
            label: "Upcoming Bookings",
            value: schedule.upcoming.length,
            hint: schedule.next
              ? `Next: ${formatMonthDayYear(schedule.next.start)}`
              : "Nothing scheduled",
          },
          {
            icon: Clock,
            label: "Open Requests",
            value: openRequests?.total ?? "–",
            hint: "In your service category",
          },
          {
            icon: Star,
            label: "Total Reviews",
            value: ratings?.total ?? "–",
            hint: ratings?.average
              ? `${formatRating(ratings.average)} average rating`
              : "No reviews yet",
          },
          {
            icon: Wallet,
            label: "Total Earnings",
            value: earnings
              ? formatCurrency(sumEarnings(earnings.months, "this-month", schedule.now).amount)
              : "–",
            hint: "This month",
          },
        ]
      : null

  return (
    <>
      <div className="grid grid-cols-1 gap-5 @3xl/page:grid-cols-[minmax(0,1fr)_273px]">
        <ProfessionalWelcomeBanner />
        <ProfileSummaryCard />
      </div>
      <StatGrid stats={stats} aria-label="Work summary" />
      {isError ? (
        <JobsLoadError onRetry={() => refetch()} />
      ) : schedule && activity ? (
        <>
          <div className="grid grid-cols-1 gap-5 @2xl/page:grid-cols-2 @6xl/page:grid-cols-[376fr_463fr_273fr]">
            <ScheduleSnapshotCard
              today={schedule.now}
              jobs={schedule.jobs}
              blockedTimes={blockedTimes}
            />
            <UpcomingJobsCard jobs={schedule.upcoming} today={schedule.now} />
            <div className="grid grid-cols-1 content-start gap-5 @2xl/page:col-span-2 @2xl/page:grid-cols-2 @6xl/page:col-span-1 @6xl/page:grid-cols-1">
              <ProfileCompletionCard />
              <ProfileDetailsCard />
              <RecentActivityCard activity={activity.activity} now={activity.now} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 @4xl/page:grid-cols-2">
            <CareRequestsCard requests={openRequests?.items ?? []} />
            <GrowBusinessCard />
          </div>
        </>
      ) : (
        <Skeleton className="h-105 rounded-[16px] bg-white" />
      )}
    </>
  )
}
