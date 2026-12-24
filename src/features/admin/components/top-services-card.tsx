"use client"

import Image from "next/image"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import { SERVICES } from "@/features/services/data/services"
import { cn } from "@/lib/utils"

import { useAdminTopServices } from "../hooks/use-admin-queries"
import { SERVICE_LABELS } from "../lib/filter-professionals"
import { formatCount } from "../lib/format"
import type { TopService } from "../types"
import { OverviewLoadError } from "./overview-load-error"

const SKELETON_ROWS = 4
/** By rank, so neighbouring bars never share a color. */
const BAR_CLASSES = ["bg-primary", "bg-support", "bg-info", "bg-warning"]

function ServiceImage({ service }: Pick<TopService, "service">) {
  const image = SERVICES.find(({ slug }) => slug === service)?.image
  if (!image) return null

  return (
    <Image
      src={image}
      alt=""
      sizes="59px"
      className="size-14.75 shrink-0 rounded-[8px] object-cover"
    />
  )
}

function ServiceRows({ services }: { services: TopService[] }) {
  if (services.length === 0) {
    return (
      <p className="px-(--card-spacing) text-sm text-muted-foreground">
        The most booked services will show up here after the first booking.
      </p>
    )
  }

  return (
    <ol className="flex flex-col gap-5.5 px-(--card-spacing)">
      {services.map(({ service, bookings, share }, index) => (
        <li key={service} className="flex items-start gap-3">
          <ServiceImage service={service} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-base font-medium text-ink">{SERVICE_LABELS[service]}</p>
            <p className="text-xs text-ink-faint">
              {formatCount(bookings)} {bookings === 1 ? "booking" : "bookings"}
            </p>
            <div className="flex items-center gap-1.5">
              <div
                role="meter"
                aria-label={`${SERVICE_LABELS[service]} share of bookings`}
                aria-valuenow={share}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 flex-1 overflow-hidden rounded-[4px] bg-grey-200"
              >
                <div
                  className={cn("h-full rounded-[4px]", BAR_CLASSES[index % BAR_CLASSES.length])}
                  style={{ width: `${share}%` }}
                />
              </div>
              <span className="text-sm text-ink-body">{share}%</span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function TopServicesCard() {
  const { data: services, isError, refetch } = useAdminTopServices()

  return (
    <DashboardCard className="gap-4">
      <CardHeading title="Top Services" />
      {services ? (
        <ServiceRows services={services} />
      ) : isError ? (
        <OverviewLoadError subject="top services" onRetry={() => void refetch()} />
      ) : (
        <div className="flex flex-col gap-5.5 px-(--card-spacing)">
          {Array.from({ length: SKELETON_ROWS }, (_, index) => (
            <Skeleton key={index} className="h-14.75 rounded-[8px]" />
          ))}
        </div>
      )}
    </DashboardCard>
  )
}
