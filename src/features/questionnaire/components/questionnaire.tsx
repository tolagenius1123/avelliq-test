"use client"

import { useEffect, useRef } from "react"

import { FormikChoiceCardsField } from "@/components/form/formik/formik-choice-cards-field"
import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { Progress, ProgressLabel } from "@/components/ui/progress"

import { QUESTION_ORDER, QUESTIONS } from "../data/questions"
import { useQuestionnaire } from "../hooks/use-questionnaire"
import type { Question } from "../types"
import { QuestionnaireHeader } from "./questionnaire-header"

export function Questionnaire() {
  const { formik, questionKey, stepIndex, isFinalStep, goBack } = useQuestionnaire()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(stepIndex)
  const question: Question = QUESTIONS[questionKey]
  const stepLabel = `${stepIndex + 1} of ${QUESTION_ORDER.length}`

  useEffect(() => {
    if (previousStep.current === stepIndex) return
    previousStep.current = stepIndex
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [stepIndex])

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <QuestionnaireHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-6 sm:px-10 sm:py-10">
        <Progress
          value={stepIndex + 1}
          max={QUESTION_ORDER.length}
          getAriaValueText={() => stepLabel}
          className="[&_[data-slot=progress-track]]:bg-stroke/60"
        >
          <ProgressLabel className="font-normal text-primary uppercase">
            Your personalized experience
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
            {question.title}
          </h1>
          <p className="text-base leading-[1.5] text-muted-foreground sm:text-lg">
            {question.description}
          </p>
        </div>

        <FormikForm formik={formik} aria-label={question.title} className="flex flex-col gap-8">
          {question.kind === "zip-code" ? (
            <FormikInputField
              name={questionKey}
              label="ZIP code"
              placeholder="Enter ZIP code"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={10}
              hint="Your exact home address is not required at this stage."
            />
          ) : (
            <FormikChoiceCardsField
              key={questionKey}
              name={questionKey}
              legend={question.kind === "multiple" ? "Select all that apply" : "Select one option"}
              options={question.options}
              multiple={question.kind === "multiple"}
            />
          )}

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
              {isFinalStep ? "Go to my dashboard" : "Continue"}
            </SubmitButton>
          </div>
        </FormikForm>
      </main>
    </div>
  )
}
