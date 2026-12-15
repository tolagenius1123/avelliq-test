"use client"

import { Activity, CircleCheck, CircleX, Clock } from "lucide-react"

import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { notifyComingSoon } from "@/lib/coming-soon"
import { formatCurrency } from "@/lib/currency"

import { BOOKING_METRICS, LATEST_BOOKING_EVENT, MOCK_BOOKINGS } from "../data/mock-bookings"
import { useSampleDirectory } from "../hooks/use-sample-directory"
import { SERVICE_LABELS } from "../lib/filter-professionals"
import {
  BOOKING_STATUS_LABELS,
  dateOptions,
  filterBookings,
  INITIAL_BOOKING_FILTERS,
  statusOptions,
} from "../lib/filter-records"
import { formatCentralClock, formatCentralTime, formatCount } from "../lib/format"
import type { AdminBooking } from "../types"
import { CentralTime } from "./central-time"
import { ExportButton } from "./export-button"
import { DirectoryFilter, RecordsDirectory, type RecordColumn } from "./records-directory"
import { RowActionsMenu } from "./row-actions-menu"
import { BookingBadge } from "./status-badges"

const STATUS_OPTIONS = statusOptions(BOOKING_STATUS_LABELS)
const DATE_OPTIONS = dateOptions("Booked on")

const STATS: DashboardStat[] = [
  {
    icon: Activity,
    label: "In progress",
    value: formatCount(BOOKING_METRICS["in-progress"]),
  },
  { icon: Clock, label: "Pending", value: formatCount(BOOKING_METRICS.pending) },
  { icon: CircleCheck, label: "Completed", value: formatCount(BOOKING_METRICS.completed) },
  { icon: CircleX, label: "Cancelled", value: formatCount(BOOKING_METRICS.cancelled) },
]

function LiveActivity() {
  const { bookingId, status, at, syncedAt } = LATEST_BOOKING_EVENT

  return (
    <DashboardCard className="flex-col gap-3 rounded-[10px] border-0 px-4 py-3.5 @2xl/page:flex-row @2xl/page:items-center @2xl/page:gap-5 @2xl/page:px-5">
      <p className="flex items-center gap-2 text-sm text-success">
        <span aria-hidden="true" className="size-2 rounded-full bg-success" />
        Live
      </p>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
          Live booking activity
        </h2>
        <p className="text-sm leading-[1.3] text-muted-foreground">
          #{bookingId} moved to {BOOKING_STATUS_LABELS[status]} at {formatCentralTime(at)}
        </p>
      </div>
      <p className="text-sm leading-[1.3] text-muted-foreground">
        Last synced {formatCentralClock(syncedAt)}
      </p>
    </DashboardCard>
  )
}

function BookingActions({ booking: { id, status } }: { booking: AdminBooking }) {
  const canCancel = status === "pending" || status === "in-progress"

  return (
    <RowActionsMenu
      subject={`#${id}`}
      actions={[
        { label: "View details", onSelect: notifyComingSoon },
        ...(canCancel
          ? [{ label: "Cancel booking", onSelect: notifyComingSoon, destructive: true }]
          : []),
      ]}
    />
  )
}

const COLUMNS: RecordColumn<AdminBooking>[] = [
  { header: "Booking ID", cell: ({ id }) => `#${id}` },
  { header: "Service", cell: ({ service }) => SERVICE_LABELS[service] },
  { header: "Client", cell: ({ client }) => client },
  { header: "Professional", cell: ({ professional }) => professional },
  {
    header: "Amount",
    cell: ({ amount }) => formatCurrency(amount),
    className: "pr-6 text-right",
    cellClassName: "tabular-nums",
  },
  { header: "Status", cell: ({ status }) => <BookingBadge status={status} /> },
  {
    header: "Booked on",
    cell: ({ bookedAt }) => <CentralTime date={bookedAt} show="date" />,
    cellClassName: "text-muted-foreground",
  },
  {
    header: "Time",
    cell: ({ bookedAt }) => <CentralTime date={bookedAt} show="time" />,
    cellClassName: "text-muted-foreground",
  },
  {
    header: "Action",
    cell: (booking) => <BookingActions booking={booking} />,
    className: "w-20 text-center",
  },
]

function BookingCard({ booking }: { booking: AdminBooking }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-2 text-sm leading-[1.3]">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-ink-strong">#{booking.id}</p>
          <BookingBadge status={booking.status} />
        </div>
        <p className="text-ink-strong">
          {SERVICE_LABELS[booking.service]} · {formatCurrency(booking.amount)}
        </p>
        <p className="text-muted-foreground">
          {booking.client} with {booking.professional}
        </p>
        <CentralTime
          date={booking.bookedAt}
          show="date-time"
          className="text-xs text-muted-foreground"
        />
      </div>
      <BookingActions booking={booking} />
    </div>
  )
}

export function AdminBookings() {
  const directory = useSampleDirectory({
    items: MOCK_BOOKINGS,
    initialFilters: INITIAL_BOOKING_FILTERS,
    filter: filterBookings,
  })
  const { filters, update } = directory

  return (
    <>
      <DashboardPageHeader
        title="Bookings"
        description="Track bookings, service status, and activity across Avelliq in real time."
        action={<ExportButton noun="bookings" />}
      />

      <StatGrid aria-label="Booking totals" stats={STATS} />

      <LiveActivity />

      <RecordsDirectory
        directory={directory}
        initialFilters={INITIAL_BOOKING_FILTERS}
        title="All bookings"
        note="Times in CT"
        noun="bookings"
        searchLabel="Search bookings by ID, client, professional or service"
        searchPlaceholder="Search bookings"
        filters={
          <>
            <DirectoryFilter
              label="Filter by status"
              options={STATUS_OPTIONS}
              value={filters.status}
              onChange={(status) => update({ status })}
            />
            <DirectoryFilter
              label="Filter by booking date"
              options={DATE_OPTIONS}
              value={filters.date}
              onChange={(date) => update({ date })}
            />
          </>
        }
        columns={COLUMNS}
        renderCard={(booking) => <BookingCard booking={booking} />}
      />
    </>
  )
}
