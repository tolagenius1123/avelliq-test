import Image from "next/image"

import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import { cn } from "@/lib/utils"

import { TOP_SERVICES } from "../data/mock-overview"
import { formatCount } from "../lib/format"

const TOP_SHARE = Math.max(...TOP_SERVICES.map(({ share }) => share))
/** The leading service fills most of its track, and the rest are drawn relative to it. */
const TOP_BAR_WIDTH = 75

export function TopServicesCard() {
  return (
    <DashboardCard className="gap-4">
      <CardHeading title="Top Services" />
      <ol className="flex flex-col gap-5.5 px-(--card-spacing)">
        {TOP_SERVICES.map(({ name, bookings, share, image, barClassName }) => (
          <li key={name} className="flex items-start gap-3">
            <Image
              src={image}
              alt=""
              sizes="59px"
              className="size-14.75 shrink-0 rounded-[8px] object-cover"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="text-base font-medium text-ink">{name}</p>
              <p className="text-xs text-ink-faint">{formatCount(bookings)} bookings</p>
              <div className="flex items-center gap-1.5">
                <div
                  role="meter"
                  aria-label={`${name} share of bookings`}
                  aria-valuenow={share}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2 flex-1 overflow-hidden rounded-[4px] bg-grey-200"
                >
                  <div
                    className={cn("h-full rounded-[4px]", barClassName)}
                    style={{ width: `${(share / TOP_SHARE) * TOP_BAR_WIDTH}%` }}
                  />
                </div>
                <span className="text-sm text-ink-body">{share}%</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </DashboardCard>
  )
}
