"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatTime, formatWeekday, isSameDay, toIsoDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import {
  CALENDAR_VIEWS,
  describeCursor,
  getVisibleDays,
  isOnDay,
  shiftCursor,
  type CalendarView,
} from "../lib/calendar"
import type { BlockedTime, Job, JobStatus } from "../types"

interface ChipTone {
  chip: string
  /** Stronger fill for the label-less bars a narrow month view shows instead of chips. */
  bar: string
}

const JOB_TONES: Record<JobStatus, ChipTone> = {
  confirmed: {
    chip: "bg-leaf text-primary",
    bar: "@max-lg/board:bg-primary/60",
  },
  "in-progress": {
    chip: "bg-sky-50 text-sky-800",
    bar: "@max-lg/board:bg-sky-600",
  },
  pending: {
    chip: "bg-warning/12 text-warning",
    bar: "@max-lg/board:bg-warning",
  },
  completed: {
    chip: "bg-muted text-muted-foreground",
    bar: "@max-lg/board:bg-muted-foreground/40",
  },
  cancelled: {
    chip: "bg-muted text-muted-foreground line-through",
    bar: "@max-lg/board:bg-muted",
  },
}

const BLOCKED_TONE: ChipTone = {
  chip: "bg-error/10 text-error",
  bar: "@max-lg/board:bg-error",
}

interface ScheduleBoardProps {
  view: CalendarView
  cursor: Date
  today: Date
  jobs: Job[]
  blockedTimes: BlockedTime[]
  selectedJobId?: string
  onViewChange: (view: CalendarView) => void
  onCursorChange: (cursor: Date) => void
  onSelectJob: (job: Job) => void
}

export function ScheduleBoard({
  view,
  cursor,
  today,
  jobs,
  blockedTimes,
  selectedJobId,
  onViewChange,
  onCursorChange,
  onSelectJob,
}: ScheduleBoardProps) {
  const days = getVisibleDays(view, cursor)
  const visibleJobs = jobs.filter(({ status }) => status !== "cancelled")
  const isMonth = view === "month"
  const label = describeCursor(view, cursor)

  return (
    <section aria-label="Schedule" className="@container/board flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={view} onValueChange={(value: CalendarView) => onViewChange(value)}>
          <TabsList aria-label="Calendar view" className="h-10 rounded-full bg-linen p-1">
            {CALENDAR_VIEWS.map(({ value, label: viewLabel }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="rounded-full px-4 text-sm font-normal text-ink-body data-active:bg-primary data-active:text-primary-foreground"
              >
                {viewLabel}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Previous ${view}`}
            onClick={() => onCursorChange(shiftCursor(view, cursor, -1))}
            className="rounded-full bg-linen"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <p
            aria-live="polite"
            className="min-w-36 text-center text-sm font-medium text-ink-strong"
          >
            {label}
          </p>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Next ${view}`}
            onClick={() => onCursorChange(shiftCursor(view, cursor, 1))}
            className="rounded-full bg-linen"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-[16px] border-[0.5px] border-stroke bg-white">
        <ol
          aria-label={label}
          className={cn("grid", view === "day" ? "grid-cols-1" : "grid-cols-7")}
        >
          {days.map((day) => {
            const dayJobs = visibleJobs.filter((job) => isOnDay(job, day))
            const dayBlocks = blockedTimes.filter((blocked) => isOnDay(blocked, day))
            const isToday = isSameDay(day, today)
            const isOutsideMonth = isMonth && day.getMonth() !== cursor.getMonth()

            return (
              <li
                key={toIsoDate(day)}
                className={cn(
                  "flex min-w-0 flex-col gap-1 border-[0.5px] border-stroke/60 p-1 @lg/board:p-2",
                  isMonth ? "min-h-16 @lg/board:min-h-24" : "min-h-40",
                  isOutsideMonth && "bg-linen/60"
                )}
              >
                <p className="flex items-center gap-1.5 text-xs text-ink-body @lg/board:text-sm">
                  {!isMonth && <span className="text-muted-foreground">{formatWeekday(day)}</span>}
                  <time
                    dateTime={toIsoDate(day)}
                    aria-current={isToday ? "date" : undefined}
                    className={cn(
                      "flex size-6 items-center justify-center rounded-full",
                      isToday && "bg-primary font-semibold text-primary-foreground",
                      isOutsideMonth && "text-muted-foreground"
                    )}
                  >
                    {day.getDate()}
                  </time>
                </p>
                {dayBlocks.map((blocked) => (
                  <ScheduleChip
                    key={blocked.id}
                    tone={BLOCKED_TONE}
                    compact={isMonth}
                    title="Unavailable"
                    time={blocked.isFullDay ? "All day" : formatTime(blocked.start)}
                  />
                ))}
                {dayJobs.map((job) => (
                  <ScheduleChip
                    key={job.id}
                    tone={JOB_TONES[job.status]}
                    compact={isMonth}
                    title={job.service}
                    time={formatTime(job.start)}
                    label={`${formatTime(job.start)} ${job.service} with ${job.client.name}`}
                    isSelected={job.id === selectedJobId}
                    onClick={() => onSelectJob(job)}
                  />
                ))}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

interface ScheduleChipProps {
  title: string
  time: string
  tone: ChipTone
  compact: boolean
  label?: string
  isSelected?: boolean
  onClick?: () => void
}

function ScheduleChip({
  title,
  time,
  tone,
  compact,
  label,
  isSelected,
  onClick,
}: ScheduleChipProps) {
  const content = (
    <>
      <span className={cn("truncate", compact && "hidden @lg/board:block")}>{time}</span>
      <span className={cn("truncate font-medium", compact && "hidden @lg/board:block")}>
        {title}
      </span>
      {compact && <span className="sr-only @lg/board:hidden">{label ?? `${title}, ${time}`}</span>}
    </>
  )
  const chipClass = cn(
    "flex min-w-0 flex-col rounded-[4px] px-1.5 py-1 text-left text-[10px] leading-tight @lg/board:text-[11px]",
    compact && "h-1.5 p-0 @lg/board:h-auto @lg/board:px-1.5 @lg/board:py-1",
    tone.chip,
    compact && tone.bar,
    isSelected && "ring-2 ring-primary"
  )

  if (!onClick) return <p className={chipClass}>{content}</p>

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isSelected}
      onClick={onClick}
      className={cn(
        chipClass,
        "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring",
        compact && "after:absolute after:-inset-1 relative"
      )}
    >
      {content}
    </button>
  )
}
