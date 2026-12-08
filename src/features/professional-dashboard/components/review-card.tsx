"use client"

import { StarRating } from "@/components/shared/star-rating"
import { BookingDateTile } from "@/features/bookings/components/booking-date-tile"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"

import { useReviewReply } from "../lib/review-reply-store"
import type { Review } from "../types"
import { ReviewReplyDialog } from "./review-reply-dialog"
import { ReviewResponse } from "./review-response"

export function ReviewCard({ review }: { review: Review }) {
  const { id, client, rating, comment, service, serviceDetail, jobReference, reviewedAt } = review
  const reply = useReviewReply(id)

  return (
    <article className="flex flex-col gap-4 rounded-[12px] bg-white p-4 text-sm leading-[1.4] @2xl/page:flex-row @2xl/page:items-start @2xl/page:gap-5 @2xl/page:px-5">
      <div className="flex items-center gap-3 @2xl/page:w-72 @2xl/page:shrink-0">
        <BookingDateTile date={reviewedAt} />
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
          <p>{jobReference}</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 @2xl/page:border-l-[0.5px] @2xl/page:border-stroke/60 @2xl/page:pl-5">
        <StarRating rating={rating} />
        <p className="text-base text-ink-body">{comment}</p>
        {reply ? (
          <ReviewResponse reviewId={id} reply={reply} />
        ) : (
          <ReviewReplyDialog review={review} />
        )}
      </div>
    </article>
  )
}
