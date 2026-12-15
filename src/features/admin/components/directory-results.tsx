"use client"

import { CircleAlert } from "lucide-react"
import type { ReactNode } from "react"

import { EmptyResults } from "@/components/shared/empty-results"
import { ListFooter } from "@/components/shared/list-footer"
import { Skeleton } from "@/components/ui/skeleton"
import { formatShortDate } from "@/lib/date"
import type { PageSlice } from "@/lib/pagination"
import { cn } from "@/lib/utils"

const SKELETON_ROWS = 6

interface DirectoryResultsProps<T> {
  slice: PageSlice<T> | undefined
  noun: string
  isError: boolean
  isFetching: boolean
  onRetry: () => void
  hasFilters: boolean
  noMatchesHint?: string
  onClearFilters: () => void
  onPageChange: (page: number) => void
  children: (items: T[]) => ReactNode
}

export function JoinedDate({ date }: { date: Date }) {
  return <time dateTime={date.toISOString()}>{formatShortDate(date)}</time>
}

function StatePanel({ children }: { children: ReactNode }) {
  return <div className="px-4 pb-5 @2xl/page:px-5">{children}</div>
}

export function DirectoryResults<T>({
  slice,
  noun,
  isError,
  isFetching,
  onRetry,
  hasFilters,
  noMatchesHint = "Try a different name, email or filter.",
  onClearFilters,
  onPageChange,
  children,
}: DirectoryResultsProps<T>) {
  if (isError && !slice) {
    return (
      <StatePanel>
        <EmptyResults
          icon={CircleAlert}
          title={`We couldn't load ${noun}`}
          description="Check your connection and try again."
          actionLabel="Try again"
          onReset={onRetry}
        />
      </StatePanel>
    )
  }

  if (!slice) {
    return (
      <div
        role="status"
        aria-label={`Loading ${noun}`}
        className="flex flex-col gap-3 border-t border-stroke-muted/30 px-4 py-4 @2xl/page:px-5"
      >
        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
          <Skeleton key={index} className="h-12 rounded-[8px] bg-background" />
        ))}
      </div>
    )
  }

  if (slice.total === 0) {
    return (
      <StatePanel>
        <EmptyResults
          title={`No ${noun} found`}
          description={hasFilters ? noMatchesHint : `There are no ${noun} yet.`}
          actionLabel={hasFilters ? "Clear filters" : "Refresh"}
          onReset={hasFilters ? onClearFilters : onRetry}
        />
      </StatePanel>
    )
  }

  return (
    <div aria-busy={isFetching} className={cn("transition-opacity", isFetching && "opacity-60")}>
      {children(slice.items)}
      <div className="border-t border-stroke-muted/30 px-4 pb-5 @2xl/page:px-5">
        <ListFooter slice={slice} noun={noun} onPageChange={onPageChange} />
      </div>
    </div>
  )
}
