"use client"

import { CircleCheck, CirclePause, Layers, LayoutList, Plus } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { notifyComingSoon } from "@/lib/coming-soon"

import { MOCK_SERVICES, SERVICE_METRICS } from "../data/mock-services"
import { useSampleDirectory } from "../hooks/use-sample-directory"
import {
  dateOptions,
  filterServices,
  INITIAL_SERVICE_FILTERS,
  SERVICE_STATUS_LABELS,
  statusOptions,
} from "../lib/filter-records"
import { formatCount } from "../lib/format"
import type { AdminService } from "../types"
import { CentralTime } from "./central-time"
import { DirectoryFilter, RecordsDirectory, type RecordColumn } from "./records-directory"
import { RowActionsMenu } from "./row-actions-menu"
import { ServiceBadge } from "./status-badges"

const STATUS_OPTIONS = statusOptions(SERVICE_STATUS_LABELS)
const DATE_OPTIONS = dateOptions("Date added")

const STATS: DashboardStat[] = [
  { icon: Layers, label: "Total services", value: formatCount(SERVICE_METRICS.total) },
  { icon: CircleCheck, label: "Active services", value: formatCount(SERVICE_METRICS.active) },
  { icon: CirclePause, label: "Inactive services", value: formatCount(SERVICE_METRICS.inactive) },
  { icon: LayoutList, label: "Categories", value: formatCount(SERVICE_METRICS.categories) },
]

function ServiceImage({ service }: { service: AdminService }) {
  return (
    <Image
      src={service.image}
      alt=""
      sizes="80px"
      className="h-16.5 w-20 shrink-0 rounded-[8px] object-cover"
    />
  )
}

function ServiceActions({ service: { name, status } }: { service: AdminService }) {
  const isActive = status === "active"

  return (
    <RowActionsMenu
      subject={name}
      actions={[
        { label: "Edit service", onSelect: notifyComingSoon },
        {
          label: isActive ? "Deactivate" : "Activate",
          onSelect: notifyComingSoon,
          destructive: isActive,
        },
      ]}
    />
  )
}

const COLUMNS: RecordColumn<AdminService>[] = [
  {
    header: "Service Category",
    cell: (service) => (
      <div className="flex items-center gap-4">
        <ServiceImage service={service} />
        {service.name}
      </div>
    ),
    cellClassName: "py-3.5",
  },
  {
    header: "Services",
    cell: ({ services }) => services,
    cellClassName: "text-muted-foreground",
  },
  { header: "Status", cell: ({ status }) => <ServiceBadge status={status} /> },
  {
    header: "Date added",
    cell: ({ addedAt }) => <CentralTime date={addedAt} show="date" />,
    cellClassName: "text-muted-foreground",
  },
  {
    header: "Total Bookings",
    cell: ({ bookings }) => formatCount(bookings),
    cellClassName: "tabular-nums",
  },
  {
    header: "Action",
    cell: (service) => <ServiceActions service={service} />,
    className: "w-20 text-center",
  },
]

export function AdminServices() {
  const directory = useSampleDirectory({
    items: MOCK_SERVICES,
    initialFilters: INITIAL_SERVICE_FILTERS,
    filter: filterServices,
  })
  const { filters, update } = directory

  return (
    <>
      <DashboardPageHeader
        title="Services"
        description="Manage all services offered on Avelliq."
        action={
          <Button
            size="pill-sm"
            onClick={notifyComingSoon}
            className="h-10 w-full px-6 @2xl/page:w-auto"
          >
            <Plus aria-hidden="true" />
            Add service
          </Button>
        }
      />

      <StatGrid aria-label="Service totals" stats={STATS} />

      <RecordsDirectory
        directory={directory}
        initialFilters={INITIAL_SERVICE_FILTERS}
        noun="service categories"
        searchLabel="Search services by category or service"
        searchPlaceholder="Search services"
        filters={
          <>
            <DirectoryFilter
              label="Filter by status"
              options={STATUS_OPTIONS}
              value={filters.status}
              onChange={(status) => update({ status })}
            />
            <DirectoryFilter
              label="Filter by date added"
              options={DATE_OPTIONS}
              value={filters.date}
              onChange={(date) => update({ date })}
            />
          </>
        }
        columns={COLUMNS}
        selectionLabel={({ name }) => name}
        renderCard={(service) => (
          <div className="flex items-start gap-3">
            <ServiceImage service={service} />
            <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 text-sm leading-[1.3]">
              <p className="text-ink-strong">{service.name}</p>
              <p className="text-muted-foreground">{service.services}</p>
              <ServiceBadge status={service.status} />
              <p className="text-xs text-muted-foreground">
                {formatCount(service.bookings)} bookings · Added{" "}
                <CentralTime date={service.addedAt} show="date" />
              </p>
            </div>
            <ServiceActions service={service} />
          </div>
        )}
      />
    </>
  )
}
