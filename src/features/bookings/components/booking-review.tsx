import { StarRating } from "@/components/shared/star-rating"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import type { Review } from "@/features/reviews/types"
import { formatMonthDayYear } from "@/lib/date"

interface BookingReviewProps {
  review: Review
  professionalName: string
}

export function BookingReview({ review, professionalName }: BookingReviewProps) {
  const { rating, comment, createdAt, reply } = review

  return (
    <DashboardCard className="gap-4 rounded-[16px] p-4 @md/page:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
          Your review
        </h2>
        <p className="text-sm text-muted-foreground">{formatMonthDayYear(createdAt)}</p>
      </div>
      <StarRating rating={rating} />
      {comment && (
        <p className="text-base leading-[1.4] wrap-break-word whitespace-pre-line text-ink-body">
          {comment}
        </p>
      )}
      {reply && (
        <div className="flex flex-col gap-1.5 rounded-[12px] bg-background p-4 text-sm leading-[1.4]">
          <p className="font-medium text-ink-strong">{professionalName} replied</p>
          <p className="wrap-break-word whitespace-pre-line text-ink-body">{reply.text}</p>
        </div>
      )}
    </DashboardCard>
  )
}
