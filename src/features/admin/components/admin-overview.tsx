"use client"

import { BriefcaseBusiness, Calendar, CalendarDays, CreditCard, UsersRound } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

import wave from "@/assets/images/dashboard/wave.png"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { OptionSelect } from "@/features/professional-dashboard/components/option-select"
import { formatCompactCurrency } from "@/lib/currency"

import { STAT_PERIODS } from "../data/overview-options"
import { useOverviewTotals } from "../hooks/use-admin-queries"
import { formatCount } from "../lib/format"
import type { OverviewPeriod, OverviewTotals } from "../types"
import { AdminRecentActivity } from "./admin-recent-activity"
import { OverviewLoadError } from "./overview-load-error"
import { PlatformGrowthCard } from "./platform-growth-card"
import { QuickActionsCard } from "./quick-actions-card"
import { TopServicesCard } from "./top-services-card"

const toOverviewStats = ({
  users,
  professionals,
  bookings,
  revenue,
}: OverviewTotals): DashboardStat[] => [
  {
    icon: UsersRound,
    label: "Total Users",
    value: formatCount(users.value),
    trend: users.change,
  },
  {
    icon: BriefcaseBusiness,
    label: "Total Professionals",
    value: formatCount(professionals.value),
    trend: professionals.change,
  },
  {
    icon: CalendarDays,
    label: "Total Bookings",
    value: formatCount(bookings.value),
    trend: bookings.change,
  },
  {
    icon: CreditCard,
    label: "Total Revenue",
    value: formatCompactCurrency(revenue.value),
    trend: revenue.change,
  },
]

export function AdminOverview() {
  const [period, setPeriod] = useState<OverviewPeriod>("30-days")
  const { data: totals, isError, refetch } = useOverviewTotals(period)

  return (
    <>
      <DashboardPageHeader
        title={
          <>
            Hello{" "}
            <Image
              src={wave}
              alt=""
              loading="eager"
              className="inline-block size-7 align-[-0.1em]"
            />
          </>
        }
        description="Welcome back! Here's an overview of Avelliq activity."
        action={
          <OptionSelect
            aria-label="Statistics period"
            icon={Calendar}
            options={STAT_PERIODS}
            value={period}
            onValueChange={setPeriod}
            className="h-12 gap-2 rounded-full border-black/10 bg-white px-3.5 text-ink-body"
          />
        }
      />

      {isError && !totals ? (
        <OverviewLoadError subject="the platform totals" onRetry={() => void refetch()} />
      ) : (
        <StatGrid aria-label="Platform totals" stats={totals ? toOverviewStats(totals) : null} />
      )}

      <div className="grid gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_20.75rem]">
        <PlatformGrowthCard />
        <QuickActionsCard />
      </div>

      <div className="grid gap-5 @5xl/page:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <AdminRecentActivity />
        <TopServicesCard />
      </div>
    </>
  )
}
