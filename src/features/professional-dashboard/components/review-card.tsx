"use client"

import { StarRating } from "@/components/shared/star-rating"
import { BookingDateTile } from "@/features/bookings/components/booking-date-tile"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"

import type { ReceivedReview } from "@/features/reviews/types"

import { ReviewReplyDialog } from "./review-reply-dialog"
import { ReviewReport } from "./review-report"
import { ReviewResponse } from "./review-response"

export function ReviewCard({ review }: { review: ReceivedReview }) {
  const {
    id,
    client,
    rating,
    comment,
    service,
    serviceDetail,
    bookingReference,
    createdAt,
    reply,
  } = review

  return (
    <article className="flex flex-col gap-4 rounded-[12px] bg-white p-4 text-sm leading-[1.4] @2xl/page:flex-row @2xl/page:items-start @2xl/page:gap-5 @2xl/page:px-5">
      <div className="flex items-center gap-3 @2xl/page:w-72 @2xl/page:shrink-0">
        <BookingDateTile date={createdAt} />
        <ProfessionalPortrait
          professional={client}
          sizes="48px"
          className="size-12 shrink-0 rounded-full text-base"
        />
        <div className="flex min-w-0 flex-col gap-1 text-muted-foreground">
          <h3 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {client.name}
          </h3>
          <p>
            {service} · {serviceDetail}
          </p>
          <p>{bookingReference}</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 @2xl/page:border-l-[0.5px] @2xl/page:border-stroke/60 @2xl/page:pl-5">
        <StarRating rating={rating} />
        {comment && (
          <p className="text-base wrap-break-word whitespace-pre-line text-ink-body">{comment}</p>
        )}
        {reply && <ReviewResponse reviewId={id} reply={reply} />}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {!reply && <ReviewReplyDialog review={review} />}
          <ReviewReport review={review} />
        </div>
      </div>
    </article>
  )
}
