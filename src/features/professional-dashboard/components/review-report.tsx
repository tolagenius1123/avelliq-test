"use client"

import { Flag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReportReview } from "@/features/reviews/hooks/use-received-reviews"
import type { ReceivedReview } from "@/features/reviews/types"
import { reviewReportValidationSchema } from "@/schemas/validation-schemas"

import { ReviewTextDialog } from "./review-text-dialog"

const REPORT_STATUS = {
  open: "You reported this review. We're checking it.",
  closed: "We checked your report and kept this review.",
}

/** Each review can be reported once, so the button gives way to where the report stands. */
export function ReviewReport({ review }: { review: ReceivedReview }) {
  const mutation = useReportReview()

  if (review.report) {
    return <p className="text-muted-foreground">{REPORT_STATUS[review.report]}</p>
  }

  return (
    <ReviewTextDialog
      review={review}
      trigger={
        <Button
          variant="link"
          className="h-9 w-fit gap-1 px-1 text-sm font-normal text-muted-foreground"
        >
          <Flag aria-hidden="true" strokeWidth={1.5} />
          Report review
        </Button>
      }
      title="Report review"
      description="Only the Avelliq team sees your report. The review stays public while we check it."
      label="What's wrong with this review?"
      placeholder="For example, it's about someone else or shares private details."
      validationSchema={reviewReportValidationSchema}
      mutation={mutation}
      submitLabel="Send report"
      loadingLabel="Sending..."
    />
  )
}
