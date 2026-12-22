"use client"

import { useFormik } from "formik"
import { useState } from "react"

import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikStarRatingField } from "@/components/form/formik/formik-star-rating-field"
import { FormikTextareaField } from "@/components/form/formik/formik-textarea-field"
import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  REVIEW_COMMENT_MAX_LENGTH,
  reviewValidationSchema,
  type ReviewFormValues,
} from "@/schemas/validation-schemas"

import { useLeaveReview } from "../hooks/use-leave-review"
import type { Booking } from "../types"

const RATING_LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"]

export function LeaveReviewDialog({ booking }: { booking: Booking }) {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useLeaveReview()
  const { shortName } = booking.professional

  const formik = useFormik<ReviewFormValues>({
    initialValues: { rating: 0, comment: "" },
    validationSchema: reviewValidationSchema,
    onSubmit: ({ rating, comment }) =>
      mutate(
        { id: booking.id, rating, comment: comment.trim() },
        { onSuccess: () => setOpen(false) }
      ),
  })

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return
    setOpen(nextOpen)
    if (!nextOpen) formik.resetForm()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button size="pill-lg" className="font-normal" />}>
        Leave a review
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-5 overflow-y-auto rounded-[24px] p-5 sm:max-w-140 sm:p-7.5">
        <DialogHeader className="border-b border-stroke/60 pb-5">
          <DialogTitle className="font-heading text-xl font-medium text-ink-strong">
            Review your care with {shortName}
          </DialogTitle>
          <DialogDescription>
            Your review is public and can&apos;t be changed later. It shows your first name and last
            initial.
          </DialogDescription>
        </DialogHeader>
        <FormikForm formik={formik} aria-label="Leave a review" className="flex flex-col gap-5">
          <FormikStarRatingField name="rating" legend="Your rating" labels={RATING_LABELS} />
          <FormikTextareaField
            name="comment"
            label="Your review"
            optional
            placeholder={`What was it like working with ${shortName}?`}
            maxLength={REVIEW_COMMENT_MAX_LENGTH}
            rows={5}
            hint={`${formik.values.comment.length}/${REVIEW_COMMENT_MAX_LENGTH}`}
          />
          <DialogFooter className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
            <DialogClose
              disabled={isPending}
              render={<Button variant="secondary" size="pill" className="font-normal" />}
            >
              Cancel
            </DialogClose>
            <SubmitButton
              size="pill"
              isLoading={isPending}
              loadingLabel="Posting..."
              className="font-normal"
            >
              Post review
            </SubmitButton>
          </DialogFooter>
        </FormikForm>
      </DialogContent>
    </Dialog>
  )
}
