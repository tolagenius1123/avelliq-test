"use client"

import { EyeOff, Flag, MessageSquare, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { notifyComingSoon } from "@/lib/coming-soon"

import { MOCK_REVIEWS, REVIEW_METRICS } from "../data/mock-reviews"
import { useSampleDirectory } from "../hooks/use-sample-directory"
import { SERVICE_LABELS } from "../lib/filter-professionals"
import {
  filterReviews,
  INITIAL_REVIEW_FILTERS,
  RATING_OPTIONS,
  REVIEW_STATUS_LABELS,
  statusOptions,
} from "../lib/filter-records"
import { formatCount, formatRating } from "../lib/format"
import type { AdminReview } from "../types"
import { CentralTime } from "./central-time"
import { ExportButton } from "./export-button"
import { DirectoryFilter, RecordsDirectory, type RecordColumn } from "./records-directory"
import { ReviewBadge } from "./status-badges"

const STATUS_OPTIONS = statusOptions(REVIEW_STATUS_LABELS)

const STATS: DashboardStat[] = [
  {
    icon: Star,
    label: "Average rating",
    value: formatRating(REVIEW_METRICS.averageRating),
    hint: "Published reviews",
  },
  {
    icon: MessageSquare,
    label: "Total reviews",
    value: formatCount(REVIEW_METRICS.total),
    hint: "All moderation statuses",
  },
  {
    icon: Flag,
    label: "Flagged reviews",
    value: formatCount(REVIEW_METRICS.flagged),
    hint: "Awaiting moderation",
  },
  {
    icon: EyeOff,
    label: "Hidden reviews",
    value: formatCount(REVIEW_METRICS.hidden),
    hint: "Not visible to clients",
  },
]

function ModerationQueue() {
  return (
    <DashboardCard className="flex-row items-start gap-4 rounded-[10px] border-0 px-4 py-3.5 @2xl/page:items-center @2xl/page:px-5">
      <span className="flex size-9.5 shrink-0 items-center justify-center rounded-[8px] bg-warning/15 text-warning">
        <Flag aria-hidden="true" strokeWidth={1.5} className="size-5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-3 @2xl/page:flex-row @2xl/page:items-center @2xl/page:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {formatCount(REVIEW_METRICS.flagged)} flagged reviews need attention
          </h2>
          <p className="text-sm leading-[1.3] text-muted-foreground">
            Flagged reviews appear first so you can check reports before taking action.
          </p>
        </div>
        <p className="shrink-0 rounded-full bg-background px-3.5 py-1.75 text-sm leading-[1.3] text-primary">
          Flagged first
        </p>
      </div>
    </DashboardCard>
  )
}

function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1.25 tabular-nums">
      <Star aria-hidden="true" className="size-4 fill-star text-star" />
      {value.toFixed(1)}
      <span className="sr-only">out of 5 stars</span>
    </span>
  )
}

function ReviewSummary({ review }: { review: AdminReview }) {
  return (
    <div className="flex flex-col gap-1 leading-[1.3]">
      <p className="text-ink-strong">{review.text}</p>
      <p className="text-muted-foreground">
        {SERVICE_LABELS[review.service]} · {review.bookingId}
      </p>
    </div>
  )
}

function ReviewAction({ review }: { review: AdminReview }) {
  const label = review.status === "flagged" ? "Review" : "View"

  return (
    <Button
      variant="link"
      aria-label={`${label} ${review.client}'s review of ${review.professional}`}
      onClick={notifyComingSoon}
      className="h-9.5 px-1 text-sm font-normal text-primary"
    >
      {label}
    </Button>
  )
}

const COLUMNS: RecordColumn<AdminReview>[] = [
  {
    header: "Review",
    cell: (review) => <ReviewSummary review={review} />,
    className: "w-[32%] min-w-70 whitespace-normal",
    cellClassName: "py-2.5",
  },
  { header: "Rating", cell: ({ rating }) => <Rating value={rating} /> },
  { header: "Client", cell: ({ client }) => client },
  { header: "Professional", cell: ({ professional }) => professional },
  { header: "Status", cell: ({ status }) => <ReviewBadge status={status} /> },
  {
    header: "Submitted",
    cell: ({ submittedAt }) => <CentralTime date={submittedAt} show="date" />,
    cellClassName: "text-muted-foreground",
  },
  {
    header: "Action",
    cell: (review) => <ReviewAction review={review} />,
    className: "w-24 text-center",
  },
]

export function AdminReviews() {
  const directory = useSampleDirectory({
    items: MOCK_REVIEWS,
    initialFilters: INITIAL_REVIEW_FILTERS,
    filter: filterReviews,
    pageSize: 7,
  })
  const { filters, update } = directory

  return (
    <>
      <DashboardPageHeader
        title="Reviews"
        description="Monitor client feedback and manage reported reviews."
        action={<ExportButton noun="reviews" />}
      />

      <StatGrid aria-label="Review totals" stats={STATS} />

      {REVIEW_METRICS.flagged > 0 && <ModerationQueue />}

      <RecordsDirectory
        directory={directory}
        initialFilters={INITIAL_REVIEW_FILTERS}
        title="All reviews"
        noun="reviews"
        searchLabel="Search reviews by text, client, professional or booking ID"
        searchPlaceholder="Search reviews"
        filters={
          <>
            <DirectoryFilter
              label="Filter by rating"
              options={RATING_OPTIONS}
              value={filters.rating}
              onChange={(rating) => update({ rating })}
            />
            <DirectoryFilter
              label="Filter by status"
              options={STATUS_OPTIONS}
              value={filters.status}
              onChange={(status) => update({ status })}
            />
          </>
        }
        columns={COLUMNS}
        renderCard={(review) => (
          <div className="flex flex-col gap-2 text-sm leading-[1.3]">
            <div className="flex items-center justify-between gap-3 text-ink-strong">
              <Rating value={review.rating} />
              <ReviewBadge status={review.status} />
            </div>
            <ReviewSummary review={review} />
            <p className="text-muted-foreground">
              {review.client} on {review.professional}
            </p>
            <div className="flex items-center justify-between gap-3">
              <CentralTime
                date={review.submittedAt}
                show="date"
                className="text-xs text-muted-foreground"
              />
              <ReviewAction review={review} />
            </div>
          </div>
        )}
      />
    </>
  )
}
