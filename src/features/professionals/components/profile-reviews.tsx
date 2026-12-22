"use client"

import { StarRating } from "@/components/shared/star-rating"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import { Skeleton } from "@/components/ui/skeleton"
import { useProfessionalReviews } from "@/features/reviews/hooks/use-professional-reviews"
import type { PublicReview } from "@/features/reviews/types"
import { formatMonthDayYear, toIsoDate } from "@/lib/date"
import { getInitials } from "@/lib/utils"

import { ProfileSectionTitle } from "./profile-section-title"

interface ProfileReviewsProps {
  professionalId: string
  shortName: string
}

function ReviewFigure({ review, shortName }: { review: PublicReview; shortName: string }) {
  const { author, createdAt, rating, comment, reply } = review

  return (
    <figure className="flex h-full flex-col gap-4 rounded-[8px] border-[0.5px] border-black/10 px-3 py-3.5">
      <figcaption className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Avatar>
            <AvatarFallback className="bg-leaf text-xs text-primary">
              {getInitials(author)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-px">
            <p className="text-sm leading-[1.2] font-medium text-ink">{author}</p>
            <time dateTime={toIsoDate(createdAt)} className="text-[10px] text-ink-body">
              {formatMonthDayYear(createdAt)}
            </time>
          </div>
        </div>
        <StarRating rating={rating} starClassName="size-3" />
      </figcaption>
      {comment && (
        <blockquote className="text-xs leading-[1.3] wrap-break-word whitespace-pre-line text-ink-body">
          &ldquo;{comment}&rdquo;
        </blockquote>
      )}
      {reply && (
        <div className="flex flex-col gap-1 rounded-[8px] bg-background p-2.5 text-xs leading-[1.3]">
          <p className="font-medium text-ink">{shortName} replied</p>
          <p className="wrap-break-word whitespace-pre-line text-ink-body">{reply.text}</p>
        </div>
      )}
    </figure>
  )
}

export function ProfileReviews({ professionalId, shortName }: ProfileReviewsProps) {
  const {
    data: reviews,
    isError,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useProfessionalReviews(professionalId)

  if (reviews?.length === 0) return null

  return (
    <section className="flex flex-col gap-4">
      <ProfileSectionTitle className="font-normal">Ratings & Reviews</ProfileSectionTitle>
      {reviews ? (
        <Carousel
          opts={{ align: "start", containScroll: "trimSnaps" }}
          aria-label="Reviews"
          className="-mr-4 md:-mr-6"
        >
          <CarouselContent className="-ml-4 pr-4 md:pr-6">
            {reviews.map((review) => (
              <CarouselItem key={review.id} className="basis-69 pl-4">
                <ReviewFigure review={review} shortName={shortName} />
              </CarouselItem>
            ))}
            {hasNextPage && (
              <CarouselItem className="flex basis-auto items-center pl-4">
                <Button
                  variant="outline-primary"
                  size="pill-sm"
                  disabled={isFetchingNextPage}
                  onClick={() => fetchNextPage()}
                >
                  {isFetchingNextPage ? "Loading..." : "More reviews"}
                </Button>
              </CarouselItem>
            )}
          </CarouselContent>
        </Carousel>
      ) : isError ? (
        <p className="text-sm text-muted-foreground">
          We couldn&apos;t load the reviews.{" "}
          <Button variant="link" className="h-auto p-0" onClick={() => refetch()}>
            Try again
          </Button>
        </p>
      ) : (
        <Skeleton className="h-36 rounded-[8px]" />
      )}
    </section>
  )
}
