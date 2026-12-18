"use client"

import { useFormik } from "formik"
import { toast } from "sonner"

import { FormikForm } from "@/components/form/formik/formik-form"
import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { runWithErrorToast } from "@/features/auth/utils"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { professionalDetailsValidationSchema } from "@/schemas/validation-schemas"

import { DETAIL_QUESTIONS, DETAIL_SECTIONS } from "../data/detail-sections"
import {
  useProfessionalDetails,
  useSaveProfessionalDetails,
} from "../hooks/use-professional-details"
import { countAnswered, toDetailsAnswers, toDetailsFormValues } from "../lib/details-form"
import type { ProfessionalDetailsAnswers, ProfessionalDetailsFormValues } from "../types"
import { DetailQuestionField } from "./detail-question-field"

const SAVE_ERROR_MESSAGE = "We couldn't save your answers. Please try again."

export function ProfessionalDetailsForm() {
  const { data: answers, isError, refetch } = useProfessionalDetails()

  if (isError) {
    return (
      <DashboardCard className="items-start gap-3 p-5">
        <p className="text-sm text-ink-body">We couldn&apos;t load your answers.</p>
        <Button variant="outline-primary" size="pill-sm" onClick={() => refetch()}>
          Try again
        </Button>
      </DashboardCard>
    )
  }

  if (!answers) {
    return (
      <div aria-busy="true" className="flex flex-col gap-5">
        <span className="sr-only">Loading your answers</span>
        {DETAIL_SECTIONS.slice(0, 2).map(({ id }) => (
          <Skeleton key={id} className="h-80 rounded-[12px]" />
        ))}
      </div>
    )
  }

  return <DetailsForm answers={answers} />
}

function DetailsForm({ answers }: { answers: ProfessionalDetailsAnswers }) {
  const { mutateAsync: saveAnswers } = useSaveProfessionalDetails()

  const formik = useFormik<ProfessionalDetailsFormValues>({
    initialValues: toDetailsFormValues(answers),
    validationSchema: professionalDetailsValidationSchema,
    onSubmit: async (values, helpers) => {
      const isSaved = await runWithErrorToast(async () => {
        await saveAnswers(toDetailsAnswers(values))
      }, SAVE_ERROR_MESSAGE)
      if (!isSaved) return
      helpers.resetForm({ values })
      toast.success("Your answers are saved.")
    },
  })

  return (
    <FormikForm formik={formik} aria-label="Complete your profile" className="flex flex-col gap-5">
      {DETAIL_SECTIONS.map(({ id, title, description, note, questions }) => (
        <DashboardCard
          key={id}
          role="region"
          aria-labelledby={`details-${id}-title`}
          className="gap-6 p-5 @2xl/page:p-6"
        >
          <div className="flex flex-col gap-1.5">
            <h2
              id={`details-${id}-title`}
              className="font-heading text-xl leading-[1.3] font-semibold text-primary"
            >
              {title}
            </h2>
            <p className="text-sm leading-[1.4] text-muted-foreground">{description}</p>
          </div>
          <div className="flex max-w-3xl flex-col gap-6">
            {questions.map((question) => (
              <DetailQuestionField key={question.name} question={question} />
            ))}
          </div>
          {note && (
            <p className="rounded-[8px] bg-background px-4 py-3 text-sm text-ink-body">{note}</p>
          )}
        </DashboardCard>
      ))}

      <div className="sticky bottom-0 z-10 -mx-4 flex flex-col gap-3 border-t border-stroke bg-background/95 px-4 py-3 backdrop-blur md:-mx-6 md:px-6 @md/page:flex-row @md/page:items-center @md/page:justify-between">
        <p className="text-sm text-ink-body" aria-live="polite">
          {countAnswered(formik.values)} of {DETAIL_QUESTIONS.length} questions answered
        </p>
        <SubmitButton
          size="pill"
          isLoading={formik.isSubmitting}
          loadingLabel="Saving..."
          disabled={!formik.dirty}
          className="@md/page:min-w-40"
        >
          Save answers
        </SubmitButton>
      </div>
    </FormikForm>
  )
}
