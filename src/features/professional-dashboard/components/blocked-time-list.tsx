"use client"

import { Button } from "@/components/ui/button"
import { formatTimeRange, formatWeekdayMonthDay } from "@/lib/date"
import { cn } from "@/lib/utils"

import { useBlockedTimes, useDeleteBlockedTime } from "../hooks/use-blocked-times"
import type { BlockedTime } from "../types"

/** Upcoming blocked time, with a way to open it up again. Hidden while there is none. */
export function BlockedTimeList({ now, className }: { now: Date; className?: string }) {
  const { data, isError, refetch } = useBlockedTimes()
  const upcoming = data?.filter(({ end }) => end > now) ?? []

  if (!isError && upcoming.length === 0) return null

  return (
    <section
      aria-labelledby="blocked-time-title"
      className={cn("flex flex-col gap-3 rounded-[16px] bg-white p-4", className)}
    >
      <h2
        id="blocked-time-title"
        className="font-heading text-xl leading-[1.2] font-medium text-primary"
      >
        Blocked time
      </h2>
      {isError ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">We couldn&apos;t load your blocked time.</p>
          <Button variant="outline-primary" size="pill-sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <ul className="flex min-h-0 flex-col divide-y divide-stroke/60 overflow-y-auto">
          {upcoming.map((blockedTime) => (
            <BlockedTimeRow key={blockedTime.id} blockedTime={blockedTime} />
          ))}
        </ul>
      )}
    </section>
  )
}

function BlockedTimeRow({ blockedTime }: { blockedTime: BlockedTime }) {
  const { mutate, isPending } = useDeleteBlockedTime()
  const { start, end, isFullDay } = blockedTime
  const day = formatWeekdayMonthDay(start)
  const time = isFullDay ? "All day" : formatTimeRange(start, end)

  return (
    <li className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
      <p className="flex min-w-0 flex-col gap-0.5 text-sm">
        <span className="font-medium text-ink-strong">{day}</span>
        <span className="text-muted-foreground">{time}</span>
      </p>
      <Button
        variant="outline-primary"
        size="pill-sm"
        className="h-9 px-3.5"
        aria-label={`Unblock ${day}, ${time}`}
        aria-busy={isPending}
        disabled={isPending}
        onClick={() => mutate(blockedTime)}
      >
        Unblock
      </Button>
    </li>
  )
}
