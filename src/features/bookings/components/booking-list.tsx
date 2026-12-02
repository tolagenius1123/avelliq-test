"use client"

import { EmptyResults } from "@/components/shared/empty-results"
import { ListFooter } from "@/components/shared/list-footer"
import { UnderlineTabs } from "@/components/shared/underline-tabs"
import { Tabs, TabsContent } from "@/components/ui/tabs"

import { getServiceOptions, type BookingTab } from "../data/options"
import { useBookingList } from "../hooks/use-booking-list"
import type { Booking } from "../types"
import { BookingFilterBar } from "./booking-filter-bar"
import { BookingRow } from "./booking-row"

interface BookingListProps {
  bookings: Booking[]
  now: Date
}

export function BookingList({ bookings, now }: BookingListProps) {
  const { filters, update, setPage, tabs, slice, reset } = useBookingList(bookings, now)
  const { tab } = filters

  return (
    <Tabs
      value={tab}
      onValueChange={(value: BookingTab) => update({ tab: value })}
      className="gap-4"
    >
      <UnderlineTabs items={tabs} selected={tab} aria-label="Booking status" />

      <BookingFilterBar
        values={filters}
        serviceOptions={getServiceOptions(bookings)}
        searchLabel="Search professional or booking ID"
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
            onReset={reset}
          />
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {slice.items.map((booking) => (
                <li key={booking.id}>
                  <BookingRow booking={booking} />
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
