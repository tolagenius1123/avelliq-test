"use client"

import { PillSearchInput } from "@/components/form/pill-search-input"
import { PillSelect } from "@/components/form/pill-select"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  BOOKING_SORTS,
  DATE_RANGES,
  type BookingDateRange,
  type BookingSort,
} from "../data/options"

export interface BookingFilterValues {
  query: string
  service: string
  dateRange: BookingDateRange
  sort: BookingSort
}

interface BookingFilterBarProps {
  values: BookingFilterValues
  serviceOptions: { value: string; label: string }[]
  searchLabel: string
  onChange: (changes: Partial<BookingFilterValues>) => void
}

export function BookingFilterBar({
  values,
  serviceOptions,
  searchLabel,
  onChange,
}: BookingFilterBarProps) {
  const { query, service, dateRange, sort } = values

  return (
    <>
      <div
        role="search"
        aria-label="Search bookings"
        className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @xl:gap-4 @4xl:grid-cols-[minmax(0,1fr)_220px_240px] @[72rem]:grid-cols-[minmax(0,1fr)_232px_296px]"
      >
        <div className="@xl:col-span-2 @4xl:col-span-1">
          <PillSearchInput
            aria-label={searchLabel}
            placeholder={searchLabel}
            value={query}
            onChange={(event) => onChange({ query: event.target.value })}
          />
        </div>
        <PillSelect
          aria-label="Service"
          options={serviceOptions}
          value={service}
          onValueChange={(value) => onChange({ service: value })}
        />
        <PillSelect
          aria-label="Dates"
          options={DATE_RANGES}
          value={dateRange}
          onValueChange={(value) => onChange({ dateRange: value })}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm leading-[1.3]">
        <p className="text-muted-foreground">Times are shown in the booking&apos;s local time.</p>
        <Select
          items={BOOKING_SORTS}
          value={sort}
          onValueChange={(value) => onChange({ sort: value ?? "upcoming" })}
        >
          <SelectTrigger
            aria-label="Sort bookings"
            className="-mx-2 gap-1 border-transparent px-2 text-primary shadow-none"
          >
            Sort: <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" alignItemWithTrigger={false}>
            {BOOKING_SORTS.map(({ value, label }) => (
              <SelectItem key={value} value={value} className="py-2">
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  )
}
