"use client"

import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { cn } from "@/lib/utils"

import { useProfessionalSchedule } from "../hooks/use-professional-schedule"
import { JobList } from "./job-list"
import { JobsLoadError } from "./jobs-load-error"
import { JobMetrics } from "./job-metrics"

export function ProfessionalBookings() {
  const { data, isError, refetch } = useProfessionalSchedule()

  return (
    <>
      <DashboardPageHeader
        title="My bookings"
        description="Manage your confirmed and ongoing services."
        action={
          <Link
            href={ROUTES.professionalCalendar}
            className={cn(buttonVariants({ size: "pill-lg" }), "font-normal")}
          >
            View Calendar
          </Link>
        }
      />
      {isError ? (
        <JobsLoadError onRetry={() => refetch()} />
      ) : data ? (
        <>
          <JobMetrics jobs={data.jobs} />
          <JobList jobs={data.jobs} now={data.now} />
        </>
      ) : (
        <>
          <Skeleton className="h-28 rounded-[8px] bg-white" />
          <Skeleton className="h-150 rounded-[12px] bg-white" />
        </>
      )}
    </>
  )
}
