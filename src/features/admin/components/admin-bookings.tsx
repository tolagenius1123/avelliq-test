"use client"

import { Activity, CircleCheck, CircleX, Clock } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { formatCurrency } from "@/lib/currency"

import { useAdminBookingMetrics, useAdminBookings } from "../hooks/use-admin-queries"
import { SERVICE_LABELS } from "../lib/filter-professionals"
import {
  BOOKING_STATUS_LABELS,
  dateOptions,
  INITIAL_BOOKING_FILTERS,
  isCancellable,
  statusOptions,
} from "../lib/filter-records"
import { formatCentralClock, formatCount } from "../lib/format"
import type { AdminBooking, BookingEvent, BookingMetrics } from "../types"
import { BookingDetailsSheet } from "./booking-details-sheet"
import { CancelBookingDialog } from "./cancel-booking-dialog"
import { CentralTime } from "./central-time"
import { ExportButton } from "./export-button"
import { DirectoryFilter, RecordsDirectory, type RecordColumn } from "./records-directory"
import { RowActionsMenu } from "./row-actions-menu"
import { BookingBadge } from "./status-badges"

const STATUS_OPTIONS = statusOptions(BOOKING_STATUS_LABELS)
const DATE_OPTIONS = dateOptions("Booked on")

const toBookingStats = (metrics: BookingMetrics): DashboardStat[] => [
  { icon: Clock, label: "Upcoming", value: formatCount(metrics.upcoming) },
  { icon: Activity, label: "In progress", value: formatCount(metrics.inProgress) },
  { icon: CircleCheck, label: "Completed", value: formatCount(metrics.completed) },
  { icon: CircleX, label: "Cancelled", value: formatCount(metrics.cancelled) },
]

const EVENT_LABELS: Record<BookingEvent["kind"], string> = {
  booked: "was booked",
  cancelled: "was cancelled",
}

function LiveActivity({ event, syncedAt }: { event: BookingEvent | null; syncedAt: Date }) {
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
          {event ? (
            <>
              #{event.bookingId} {EVENT_LABELS[event.kind]} on{" "}
              <CentralTime date={event.at} show="date-time" />
            </>
          ) : (
            "New bookings and cancellations will appear here."
          )}
        </p>
      </div>
      <p className="text-sm leading-[1.3] text-muted-foreground">
        Last synced {formatCentralClock(syncedAt)}
      </p>
    </DashboardCard>
  )
}

interface BookingRowProps {
  booking: AdminBooking
  onViewDetails: (booking: AdminBooking) => void
  onCancel: (booking: AdminBooking) => void
}

function BookingIdButton({ booking, onViewDetails }: Omit<BookingRowProps, "onCancel">) {
  return (
    <Button
      variant="link"
      onClick={() => onViewDetails(booking)}
      className="h-auto justify-start p-0 text-left text-sm font-normal text-ink-strong"
    >
      #{booking.id}
    </Button>
  )
}

function BookingActions({ booking, onViewDetails, onCancel }: BookingRowProps) {
  return (
    <RowActionsMenu
      subject={`#${booking.id}`}
      actions={[
        { label: "View details", onSelect: () => onViewDetails(booking) },
        ...(isCancellable(booking)
          ? [{ label: "Cancel booking", onSelect: () => onCancel(booking), destructive: true }]
          : []),
      ]}
    />
  )
}

const bookingColumns = ({
  onViewDetails,
  onCancel,
}: Omit<BookingRowProps, "booking">): RecordColumn<AdminBooking>[] => [
  {
    header: "Booking ID",
    cell: (booking) => <BookingIdButton booking={booking} onViewDetails={onViewDetails} />,
  },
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
    cell: (booking) => (
      <BookingActions booking={booking} onViewDetails={onViewDetails} onCancel={onCancel} />
    ),
    className: "w-20 text-center",
  },
]

function BookingCard({ booking, onViewDetails, onCancel }: BookingRowProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-2 text-sm leading-[1.3]">
        <div className="flex flex-wrap items-center gap-2">
          <BookingIdButton booking={booking} onViewDetails={onViewDetails} />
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
      <BookingActions booking={booking} onViewDetails={onViewDetails} onCancel={onCancel} />
    </div>
  )
}

export function AdminBookings() {
  const directory = useAdminBookings()
  const { filters, update } = directory
  const { data: metrics, dataUpdatedAt } = useAdminBookingMetrics()
  const [viewing, setViewing] = useState<AdminBooking | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [cancelling, setCancelling] = useState<AdminBooking | null>(null)
  const [isCancelOpen, setIsCancelOpen] = useState(false)

  const viewDetails = (booking: AdminBooking) => {
    setViewing(booking)
    setIsDetailsOpen(true)
  }

  /** The prompt replaces the details drawer, whose row is out of date once the booking is cancelled. */
  const openCancel = (booking: AdminBooking) => {
    setIsDetailsOpen(false)
    setCancelling(booking)
    setIsCancelOpen(true)
  }

  return (
    <>
      <DashboardPageHeader
        title="Bookings"
        description="Track bookings, service status, and activity across Avelliq in real time."
        action={<ExportButton noun="bookings" />}
      />

      <StatGrid aria-label="Booking totals" stats={metrics ? toBookingStats(metrics) : null} />

      {metrics && <LiveActivity event={metrics.latestEvent} syncedAt={new Date(dataUpdatedAt)} />}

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
        columns={bookingColumns({ onViewDetails: viewDetails, onCancel: openCancel })}
        renderCard={(booking) => (
          <BookingCard booking={booking} onViewDetails={viewDetails} onCancel={openCancel} />
        )}
      />

      <BookingDetailsSheet
        booking={viewing}
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        onCancel={openCancel}
      />

      <CancelBookingDialog
        booking={cancelling}
        open={isCancelOpen}
        onOpenChange={setIsCancelOpen}
      />
    </>
  )
}
