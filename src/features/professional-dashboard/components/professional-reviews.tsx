"use client"

import { MessageSquareText } from "lucide-react"
import { useMemo, useState } from "react"

import { EmptyState } from "@/components/shared/empty-state"
import { ListSkeleton } from "@/components/shared/list-skeleton"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { useNow } from "@/hooks/use-now"

import { createMockReviews, RATING_SUMMARY } from "../data/mock-reviews"
import { matchesReviewFilter, REVIEW_FILTERS, type ReviewFilter } from "../lib/reviews"
import { OptionSelect } from "./option-select"
import { RatingSummary } from "./rating-summary"
import { ReviewCard } from "./review-card"

export function ProfessionalReviews() {
  const now = useNow()
  const reviews = useMemo(() => (now ? createMockReviews(now) : null), [now])
  const [filter, setFilter] = useState<ReviewFilter>("all")
  const visible = reviews?.filter((review) => matchesReviewFilter(review, filter)) ?? []

  return (
    <>
      <DashboardPageHeader
        title="Reviews"
        description="See what clients are saying about your services."
      />
      <RatingSummary summary={RATING_SUMMARY} />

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
            onValueChange={setFilter}
            className="h-12 min-w-40 rounded-full bg-white px-5 text-base"
          />
        </div>

        {!reviews ? (
          <ListSkeleton />
        ) : visible.length === 0 ? (
          <EmptyState icon={MessageSquareText} message="No recent reviews with this rating." />
        ) : (
          <ul className="flex flex-col gap-3">
            {visible.map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
