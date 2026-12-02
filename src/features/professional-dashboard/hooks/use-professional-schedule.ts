"use client"

import { useMemo } from "react"

import { useNow } from "@/hooks/use-now"

import { createMockBlockedTimes, createMockJobs } from "../data/mock-jobs"
import { useAddedBlockedTimes } from "../lib/blocked-time-store"
import { isUpcomingJob, resolveJobStatus } from "../lib/job-status"

export function useProfessionalSchedule() {
  const now = useNow()
  const addedBlockedTimes = useAddedBlockedTimes()

  return useMemo(() => {
    if (!now) return null

    const jobs = createMockJobs(now)
      .map((job) => ({ ...job, status: resolveJobStatus(job, now) }))
      .sort((first, second) => first.start.getTime() - second.start.getTime())
    const upcoming = jobs.filter(isUpcomingJob)
    const blockedTimes = [...createMockBlockedTimes(now), ...addedBlockedTimes]

    return { now, jobs, upcoming, next: upcoming.at(0), blockedTimes }
  }, [now, addedBlockedTimes])
}
