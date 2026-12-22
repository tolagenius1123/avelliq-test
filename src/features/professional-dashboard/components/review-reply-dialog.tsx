"use client"

import { useFormik } from "formik"
import { Reply } from "lucide-react"
import { useState } from "react"

import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikTextareaField } from "@/components/form/formik/formik-textarea-field"
import { SubmitButton } from "@/components/form/submit-button"
import { StarRating } from "@/components/shared/star-rating"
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
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { formatMonthDayYear } from "@/lib/date"
import {
  REVIEW_REPLY_MAX_LENGTH,
  reviewReplyValidationSchema,
  type ReviewReplyFormValues,
} from "@/schemas/validation-schemas"

import { usePostReviewReply } from "@/features/reviews/hooks/use-received-reviews"
import type { ReceivedReview } from "@/features/reviews/types"

function ClientReviewSummary({ review }: { review: ReceivedReview }) {
  const { client, rating, comment, createdAt } = review

  return (
    <section
      aria-label="Client review"
      className="flex flex-col gap-3 rounded-[12px] border-[0.5px] border-black/10 p-4 text-sm leading-[1.4]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ProfessionalPortrait
            professional={client}
            sizes="40px"
            className="size-10 shrink-0 rounded-full text-sm"
          />
          <div className="flex flex-col">
            <p className="font-medium text-ink-strong">{client.name}</p>
            <p className="text-xs text-muted-foreground">{formatMonthDayYear(createdAt)}</p>
          </div>
        </div>
        <StarRating rating={rating} />
      </div>
      {comment && <p className="wrap-break-word whitespace-pre-line text-ink-body">{comment}</p>}
    </section>
  )
}

export function ReviewReplyDialog({ review }: { review: ReceivedReview }) {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = usePostReviewReply()

  const formik = useFormik<ReviewReplyFormValues>({
    initialValues: { reply: "" },
    validationSchema: reviewReplyValidationSchema,
    onSubmit: ({ reply }) =>
      mutate({ id: review.id, reply: reply.trim() }, { onSuccess: () => setOpen(false) }),
  })

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return
    setOpen(nextOpen)
    if (!nextOpen) formik.resetForm()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="outline-primary"
            className="h-9 w-fit rounded-full px-5 text-sm font-normal"
          />
        }
      >
        <Reply aria-hidden="true" strokeWidth={1.5} />
        Reply
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-5 overflow-y-auto rounded-[24px] p-5 sm:max-w-140 sm:p-7.5">
        <DialogHeader className="border-b border-stroke/60 pb-5">
          <DialogTitle className="font-heading text-xl font-medium text-ink-strong">
            Respond to review
          </DialogTitle>
          <DialogDescription>
            Your response is public, so keep it professional and helpful.
          </DialogDescription>
        </DialogHeader>
        <ClientReviewSummary review={review} />
        <FormikForm formik={formik} aria-label="Review response" className="flex flex-col gap-5">
          <FormikTextareaField
            name="reply"
            label="Your response"
            placeholder={`Thank ${review.client.name.split(" ")[0]} for their feedback...`}
            maxLength={REVIEW_REPLY_MAX_LENGTH}
            rows={5}
            hint={
              <span aria-live="polite">
                {formik.values.reply.length}/{REVIEW_REPLY_MAX_LENGTH}
              </span>
            }
          />
          <DialogFooter className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
            <DialogClose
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
              Post reply
            </SubmitButton>
          </DialogFooter>
        </FormikForm>
      </DialogContent>
    </Dialog>
  )
}
