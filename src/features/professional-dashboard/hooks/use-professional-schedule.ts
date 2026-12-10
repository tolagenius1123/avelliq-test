"use client"

import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

import { useNow } from "@/hooks/use-now"
import { addDays, startOfDay, toIsoDate } from "@/lib/date"

import { getMyJobs } from "../api"
import { createMockBlockedTimes } from "../data/mock-blocked-times"
import { useAddedBlockedTimes } from "../lib/blocked-time-store"
import { isUpcomingJob, resolveJobStatus } from "../lib/job-status"

/** Half a year of history; bookings can be made at most 90 days ahead (MAX_DAYS_AHEAD on the server). */
const HISTORY_DAYS = 180
const DAYS_AHEAD = 92

export const professionalJobKeys = {
  all: ["professional", "jobs"] as const,
  range: (from: Date) => ["professional", "jobs", toIsoDate(from)] as const,
}

export function useProfessionalSchedule() {
  const now = useNow()
  const today = now && startOfDay(now)
  const from = today && addDays(today, -HISTORY_DAYS)
  const addedBlockedTimes = useAddedBlockedTimes()

  const query = useQuery({
    queryKey: professionalJobKeys.range(from ?? new Date(0)),
    queryFn: () => getMyJobs(from!, addDays(today!, DAYS_AHEAD)),
    enabled: Boolean(from),
  })

  const data = useMemo(() => {
    if (!now || !query.data) return null

    const jobs = query.data
      .map((job) => ({ ...job, status: resolveJobStatus(job, now) }))
      .sort((first, second) => first.start.getTime() - second.start.getTime())
    const upcoming = jobs.filter(isUpcomingJob)
    // Blocked time has no table on the server yet, so it stays mock and in memory.
    const blockedTimes = [...createMockBlockedTimes(now), ...addedBlockedTimes]

    return { now, jobs, upcoming, next: upcoming.at(0), blockedTimes }
  }, [now, query.data, addedBlockedTimes])

  return { data, isError: query.isError, refetch: query.refetch }
}
