"use client"

import { useFormik } from "formik"
import { useState, type ReactElement } from "react"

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
  REVIEW_TEXT_MAX_LENGTH,
  type reviewReplyValidationSchema,
  type ReviewTextFormValues,
} from "@/schemas/validation-schemas"

import type { usePostReviewReply } from "@/features/reviews/hooks/use-received-reviews"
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

interface ReviewTextDialogProps {
  review: ReceivedReview
  trigger: ReactElement
  title: string
  description: string
  label: string
  placeholder: string
  validationSchema: typeof reviewReplyValidationSchema
  mutation: ReturnType<typeof usePostReviewReply>
  submitLabel: string
  loadingLabel: string
}

/** Shows a client's review above one text field: used to reply to it and to report it. */
export function ReviewTextDialog({
  review,
  trigger,
  title,
  description,
  label,
  placeholder,
  validationSchema,
  mutation: { mutate, isPending },
  submitLabel,
  loadingLabel,
}: ReviewTextDialogProps) {
  const [open, setOpen] = useState(false)

  const formik = useFormik<ReviewTextFormValues>({
    initialValues: { text: "" },
    validationSchema,
    onSubmit: ({ text }) =>
      mutate({ id: review.id, text: text.trim() }, { onSuccess: () => setOpen(false) }),
  })

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return
    setOpen(nextOpen)
    if (!nextOpen) formik.resetForm()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={trigger} />
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-5 overflow-y-auto rounded-[24px] p-5 sm:max-w-140 sm:p-7.5">
        <DialogHeader className="border-b border-stroke/60 pb-5">
          <DialogTitle className="font-heading text-xl font-medium text-ink-strong">
            {title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <ClientReviewSummary review={review} />
        <FormikForm formik={formik} aria-label={title} className="flex flex-col gap-5">
          <FormikTextareaField
            name="text"
            label={label}
            placeholder={placeholder}
            maxLength={REVIEW_TEXT_MAX_LENGTH}
            rows={5}
            hint={
              <span aria-live="polite">
                {formik.values.text.length}/{REVIEW_TEXT_MAX_LENGTH}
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
              loadingLabel={loadingLabel}
              className="font-normal"
            >
              {submitLabel}
            </SubmitButton>
          </DialogFooter>
        </FormikForm>
      </DialogContent>
    </Dialog>
  )
}
