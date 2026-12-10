"use client"

import { useEffect, useRef } from "react"

import { FormikForm } from "@/components/form/formik/formik-form"
import { SubmitButton } from "@/components/form/submit-button"

import { useProfessionalSignUp } from "../hooks/use-professional-sign-up"
import { AuthEntry } from "./auth-entry"
import { PROFESSIONAL_SIGN_UP_FIELDS } from "./professional-sign-up-fields"
import { ResendCodePrompt } from "./resend-code-prompt"
import { SignUpProgress } from "./sign-up-progress"
import { SignUpStepActions } from "./sign-up-step-actions"

export function ProfessionalSignUpForm() {
  const {
    formik,
    step,
    isFinalStep,
    isFinalStepComplete,
    goToStep,
    goBack,
    resendCode,
    isResending,
    resendSecondsLeft,
  } = useProfessionalSignUp()
  const titleRef = useRef<HTMLLegendElement>(null)
  const previousStep = useRef(step)

  useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step
    window.scrollTo({ top: 0 })
    titleRef.current?.focus({ preventScroll: true })
  }, [step])

  const StepFields = PROFESSIONAL_SIGN_UP_FIELDS[step]
  const { isSubmitting } = formik

  if (step === "account") {
    return (
      <AuthEntry mode="sign-up" role="professional">
        <FormikForm
          formik={formik}
          aria-label="Create professional account"
          className="flex flex-col gap-4"
        >
          <StepFields titleRef={titleRef} />
          <SubmitButton
            size="pill"
            isLoading={isSubmitting}
            disabled={!formik.values.agreeToTerms}
            loadingLabel="Sending code..."
            className="w-full"
          >
            Verify Email & Continue
          </SubmitButton>
        </FormikForm>
      </AuthEntry>
    )
  }

  if (step === "verify") {
    return (
      <FormikForm
        formik={formik}
        aria-label="Verify your email"
        className="@container flex flex-col gap-6"
      >
        <StepFields titleRef={titleRef} />
        <ResendCodePrompt
          secondsLeft={resendSecondsLeft}
          isResending={isResending}
          disabled={isSubmitting}
          onResend={resendCode}
        />
        <SignUpStepActions
          isSubmitting={isSubmitting}
          submitLabel="Verify & Continue"
          loadingLabel="Verifying code..."
          onBack={goBack}
        />
      </FormikForm>
    )
  }

  const isReadyToCreate = isFinalStep && isFinalStepComplete

  return (
    <>
      <SignUpProgress
        currentStage={step}
        isCurrentComplete={isReadyToCreate}
        disabled={isSubmitting}
        onSelect={goToStep}
      />
      <FormikForm
        formik={formik}
        aria-label="Create professional account"
        className="@container flex flex-col gap-6"
      >
        <StepFields titleRef={titleRef} />
        <SignUpStepActions
          isSubmitting={isSubmitting}
          submitLabel={isReadyToCreate ? "Create Professional Account" : "Continue"}
          loadingLabel="Creating account..."
          onBack={goBack}
        />
      </FormikForm>
    </>
  )
}
