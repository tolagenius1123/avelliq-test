"use client"

import { EmptyResults } from "@/components/shared/empty-results"
import { ListFooter } from "@/components/shared/list-footer"
import { UnderlineTabs } from "@/components/shared/underline-tabs"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { BookingFilterBar } from "@/features/bookings/components/booking-filter-bar"
import { BookingRowLayout } from "@/features/bookings/components/booking-row"
import {
  ALL_SERVICES,
  BOOKINGS_PAGE_SIZE,
  getServiceOptions,
} from "@/features/bookings/data/options"
import { useFilteredList } from "@/hooks/use-filtered-list"

import { describeJobAmount } from "../lib/job-status"
import { filterJobs, JOB_TABS, type JobFilters, type JobTab } from "../lib/filter-jobs"
import { jobDetailsHref } from "../lib/routes"
import type { Job } from "../types"

const INITIAL_FILTERS: JobFilters = {
  tab: "upcoming",
  query: "",
  service: ALL_SERVICES,
  dateRange: "all",
  sort: "upcoming",
}

interface JobListProps {
  jobs: Job[]
  now: Date
}

export function JobList({ jobs, now }: JobListProps) {
  const { filters, update, setPage, slice } = useFilteredList({
    items: jobs,
    initialFilters: INITIAL_FILTERS,
    pageSize: BOOKINGS_PAGE_SIZE,
    filter: (items, current) => filterJobs(items, current, now),
  })
  const { tab } = filters

  return (
    <Tabs value={tab} onValueChange={(value: JobTab) => update({ tab: value })} className="gap-4">
      <UnderlineTabs items={JOB_TABS} selected={tab} aria-label="Booking status" />

      <BookingFilterBar
        values={filters}
        serviceOptions={getServiceOptions(jobs)}
        searchLabel="Search client or booking ID"
        onChange={update}
      />

      <TabsContent value={tab} className="flex flex-col gap-3">
        <p role="status" className="sr-only">
          {slice.total} {slice.total === 1 ? "booking" : "bookings"} found
        </p>
        {slice.total === 0 ? (
          <EmptyResults
            title="No bookings to show"
            description="Try a different name, service or date."
            onReset={() => update({ ...INITIAL_FILTERS, tab, sort: filters.sort })}
          />
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {slice.items.map((job) => (
                <li key={job.id}>
                  <BookingRowLayout
                    reference={job.id}
                    person={job.client}
                    service={job.service}
                    serviceDetail={job.serviceDetail}
                    start={job.start}
                    end={job.end}
                    hours={job.hours}
                    city={job.city}
                    amountLabel={describeJobAmount(job)}
                    status={job.status}
                    href={jobDetailsHref(job.id)}
                  />
                </li>
              ))}
            </ul>
            <ListFooter slice={slice} noun="bookings" onPageChange={setPage} />
          </>
        )}
      </TabsContent>
    </Tabs>
  )
}
