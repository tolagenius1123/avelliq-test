import {
  ALL_SERVICES,
  type BookingDateRange,
  type BookingSort,
} from "@/features/bookings/data/options"
import { isInDateRange, sortByTimeline } from "@/features/bookings/lib/filter-bookings"

import type { Job } from "../types"
import { isUpcomingJob } from "./job-status"

export type JobTab = "upcoming" | "in-progress" | "completed" | "cancelled"

export const JOB_TABS: { value: JobTab; label: string }[] = [
  { value: "upcoming", label: "Upcoming" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
]

export interface JobFilters {
  tab: JobTab
  query: string
  service: string
  dateRange: BookingDateRange
  sort: BookingSort
}

export const matchesJobTab = (job: Job, tab: JobTab) =>
  tab === "upcoming" ? isUpcomingJob(job) : job.status === tab

function matchesQuery({ id, client }: Job, query: string) {
  const term = query.trim().toLowerCase()
  return [id, client.name].some((text) => text.toLowerCase().includes(term))
}

export function filterJobs(jobs: Job[], filters: JobFilters, now: Date) {
  const { tab, query, service, dateRange, sort } = filters
  const matches = jobs.filter(
    (job) =>
      matchesJobTab(job, tab) &&
      matchesQuery(job, query) &&
      (service === ALL_SERVICES || job.service === service) &&
      isInDateRange(job, dateRange, now)
  )

  return sortByTimeline(matches, sort, now, isUpcomingJob)
}
