"use client"

import { Info } from "lucide-react"
import { useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { useLinkedId } from "@/hooks/use-linked-id"
import { cn } from "@/lib/utils"

import { useBlockedTimes } from "../hooks/use-blocked-times"
import { useProfessionalSchedule } from "../hooks/use-professional-schedule"
import type { CalendarView } from "../lib/calendar"
import { JOB_QUERY_PARAM } from "../lib/routes"
import type { Job } from "../types"
import { BlockTimeDialog } from "./block-time-dialog"
import { BlockedTimeList } from "./blocked-time-list"
import { JobAgenda } from "./job-agenda"
import { JobDetailsPanel } from "./job-details-panel"
import { JobsLoadError } from "./jobs-load-error"
import { ScheduleBoard } from "./schedule-board"

const PANEL_HEIGHT_CLASS =
  "@5xl/page:h-[calc(100svh-15.5rem)] @5xl/page:max-h-200 @5xl/page:min-h-140"

export function ProfessionalCalendar() {
  const { data, isError, refetch } = useProfessionalSchedule()
  const { data: blockedTimes = [] } = useBlockedTimes()
  const [view, setView] = useState<CalendarView>("month")
  const [cursor, setCursor] = useState<Date | null>(null)
  const [selectedJobId, setSelectedJobId] = useState<string>()
  const clearLinkedJob = useLinkedId(JOB_QUERY_PARAM, (id) => {
    setSelectedJobId(id)
    setCursor(null)
  })

  const header = (
    <DashboardPageHeader
      title="Calendar"
      description="Manage your confirmed and ongoing services."
      action={<BlockTimeDialog jobs={data?.jobs ?? []} />}
    />
  )

  if (!data) {
    return (
      <>
        {header}
        {isError ? (
          <JobsLoadError onRetry={() => refetch()} />
        ) : (
          <Skeleton className="h-140 rounded-[16px] bg-white" />
        )}
      </>
    )
  }

  const selectedJob =
    data.jobs.find(({ id }) => id === selectedJobId) ?? (selectedJobId ? undefined : data.next)
  const activeCursor = cursor ?? selectedJob?.start ?? data.now
  const agendaJobs = data.jobs.filter(
    ({ status }) => status !== "cancelled" && status !== "completed"
  )

  const selectJob = (job: Job) => {
    setSelectedJobId(job.id)
    setCursor(job.start)
    clearLinkedJob()
  }

  return (
    <>
      {header}
      <div
        className={cn(
          "grid grid-cols-1 gap-4 @5xl/page:grid-cols-[248px_minmax(0,1fr)_280px]",
          PANEL_HEIGHT_CLASS
        )}
      >
        <div className="flex min-w-0 flex-col gap-4 @5xl/page:order-2 @5xl/page:overflow-y-auto">
          <ScheduleBoard
            view={view}
            cursor={activeCursor}
            today={data.now}
            jobs={data.jobs}
            blockedTimes={blockedTimes}
            selectedJobId={selectedJob?.id}
            onViewChange={setView}
            onCursorChange={setCursor}
            onSelectJob={selectJob}
          />
          <p className="flex items-center gap-2.5 rounded-[12px] bg-background px-4 py-3 text-sm text-ink-strong">
            <Info aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0 text-primary" />
            Times are shown in your local time.
          </p>
        </div>
        <JobDetailsPanel
          job={selectedJob}
          className="@5xl/page:order-3 @5xl/page:overflow-y-auto"
        />
        <div className="flex min-h-0 min-w-0 flex-col gap-4 @5xl/page:order-1">
          <JobAgenda
            jobs={agendaJobs}
            selectedJobId={selectedJob?.id}
            onSelectJob={selectJob}
            className="max-h-120 @5xl/page:max-h-none @5xl/page:flex-1"
          />
          <BlockedTimeList now={data.now} className="max-h-80 shrink-0" />
        </div>
      </div>
    </>
  )
}
