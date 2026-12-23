"use client"

import { Reply } from "lucide-react"

import { Button } from "@/components/ui/button"
import { usePostReviewReply } from "@/features/reviews/hooks/use-received-reviews"
import type { ReceivedReview } from "@/features/reviews/types"
import { reviewReplyValidationSchema } from "@/schemas/validation-schemas"

import { ReviewTextDialog } from "./review-text-dialog"

export function ReviewReplyDialog({ review }: { review: ReceivedReview }) {
  return (
    <ReviewTextDialog
      review={review}
      trigger={
        <Button
          variant="outline-primary"
          className="h-9 w-fit rounded-full px-5 text-sm font-normal"
        >
          <Reply aria-hidden="true" strokeWidth={1.5} />
          Reply
        </Button>
      }
      title="Respond to review"
      description="Your response is public, so keep it professional and helpful."
      label="Your response"
      placeholder={`Thank ${review.client.name.split(" ")[0]} for their feedback...`}
      validationSchema={reviewReplyValidationSchema}
      mutation={usePostReviewReply()}
      submitLabel="Post reply"
      loadingLabel="Posting..."
    />
  )
}
