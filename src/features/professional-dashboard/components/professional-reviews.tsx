"use client"

import { CloudOff, MessageSquareText } from "lucide-react"
import { useState } from "react"

import { EmptyResults } from "@/components/shared/empty-results"
import { EmptyState } from "@/components/shared/empty-state"
import { ListFooter } from "@/components/shared/list-footer"
import { ListSkeleton } from "@/components/shared/list-skeleton"
import { Skeleton } from "@/components/ui/skeleton"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { useRatingSummary, useReceivedReviews } from "@/features/reviews/hooks/use-received-reviews"
import { REVIEW_FILTERS, type ReviewFilter } from "@/features/reviews/lib/ratings"

import { OptionSelect } from "./option-select"
import { RatingSummary } from "./rating-summary"
import { ReviewCard } from "./review-card"

export function ProfessionalReviews() {
  const [filter, setFilter] = useState<ReviewFilter>("all")
  const [page, setPage] = useState(1)
  const summary = useRatingSummary()
  const { data: reviews, isError, refetch } = useReceivedReviews(filter, page)

  const retry = () => {
    void summary.refetch()
    void refetch()
  }

  return (
    <>
      <DashboardPageHeader
        title="Reviews"
        description="See what clients are saying about your services."
      />
      {summary.data ? (
        <RatingSummary summary={summary.data} />
      ) : (
        !summary.isError && <Skeleton className="h-32 rounded-[8px] bg-white" />
      )}

      <section aria-labelledby="recent-reviews-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="recent-reviews-heading"
            className="font-heading text-xl leading-[1.2] font-medium text-primary @xl/page:text-2xl"
          >
            Recent reviews
          </h2>
          <OptionSelect
            aria-label="Filter reviews by rating"
            options={REVIEW_FILTERS}
            value={filter}
            onValueChange={(next) => {
              setFilter(next)
              setPage(1)
            }}
            className="h-12 min-w-40 rounded-full bg-white px-5 text-base"
          />
        </div>

        {isError || summary.isError ? (
          <EmptyResults
            icon={CloudOff}
            title="We couldn't load your reviews"
            description="Check your connection and try again."
            actionLabel="Try again"
            onReset={retry}
          />
        ) : !reviews ? (
          <ListSkeleton />
        ) : reviews.total === 0 ? (
          <EmptyState
            icon={MessageSquareText}
            message={
              filter === "all"
                ? "No reviews yet. Clients can review you once their care is complete."
                : "No reviews with this rating."
            }
          />
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {reviews.items.map((review) => (
                <li key={review.id}>
                  <ReviewCard review={review} />
                </li>
              ))}
            </ul>
            <ListFooter slice={reviews} noun="reviews" onPageChange={setPage} />
          </>
        )}
      </section>
    </>
  )
}
