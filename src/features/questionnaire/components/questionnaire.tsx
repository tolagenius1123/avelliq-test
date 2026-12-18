"use client"

import type { FormikValues } from "formik"
import { useEffect, useRef } from "react"

import { FormikForm } from "@/components/form/formik/formik-form"
import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { Progress, ProgressLabel } from "@/components/ui/progress"

import { useQuestionnaire, type UseQuestionnaireOptions } from "../hooks/use-questionnaire"
import type { QuestionnaireStep } from "../types"
import type { QuestionnaireHeaderProps } from "./questionnaire-header"
import { QuestionnaireLayout } from "./questionnaire-layout"
import { QuestionnaireStepField } from "./questionnaire-step-field"

interface QuestionnaireProps<Values extends FormikValues, Key extends string> extends Omit<
  UseQuestionnaireOptions<Values, Key>,
  "stepKeys"
> {
  steps: Record<Key, QuestionnaireStep>
  header: QuestionnaireHeaderProps
  progressLabel: string
  submitLabel: string
}

export function Questionnaire<Values extends FormikValues, Key extends string>({
  steps,
  header,
  progressLabel,
  submitLabel,
  ...options
}: QuestionnaireProps<Values, Key>) {
  const { formik, stepKey, stepIndex, stepCount, isFinalStep, goBack } = useQuestionnaire({
    ...options,
    stepKeys: Object.keys(steps) as Key[],
  })
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(stepIndex)
  const step = steps[stepKey]
  const stepLabel = `${stepIndex + 1} of ${stepCount}`

  useEffect(() => {
    if (previousStep.current === stepIndex) return
    previousStep.current = stepIndex
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [stepIndex])

  return (
    <QuestionnaireLayout header={header}>
      <Progress
        value={stepIndex + 1}
        max={stepCount}
        getAriaValueText={() => stepLabel}
        className="[&_[data-slot=progress-track]]:bg-stroke/60"
      >
        <ProgressLabel className="font-normal text-primary uppercase">
          {progressLabel}
        </ProgressLabel>
        <span aria-hidden="true" className="ml-auto text-sm text-muted-foreground tabular-nums">
          {stepLabel}
        </span>
      </Progress>

      <div className="flex flex-col gap-3">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-heading text-3xl leading-[1.2] font-medium text-primary outline-none sm:text-4xl"
        >
          {step.title}
        </h1>
        {step.description && (
          <p className="text-base leading-[1.5] text-muted-foreground sm:text-lg">
            {step.description}
          </p>
        )}
      </div>

      <FormikForm formik={formik} aria-label={step.title} className="flex flex-col gap-8">
        <QuestionnaireStepField name={stepKey} field={step.field} />

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          {stepIndex > 0 && (
            <Button
              variant="outline-primary"
              size="pill-lg"
              disabled={formik.isSubmitting}
              onClick={goBack}
              className="border"
            >
              Back
            </Button>
          )}
          <SubmitButton
            size="pill-lg"
            isLoading={isFinalStep && formik.isSubmitting}
            loadingLabel="Saving..."
            className="sm:flex-1"
          >
            {isFinalStep ? submitLabel : "Continue"}
          </SubmitButton>
        </div>
      </FormikForm>
    </QuestionnaireLayout>
  )
}
