"use client"

import { useMutation } from "@tanstack/react-query"
import { useFormik } from "formik"
import { useRef, useState } from "react"
import { toast } from "sonner"

import {
  PROFESSIONAL_SIGN_UP_INITIAL_VALUES,
  PROFESSIONAL_SIGN_UP_SCHEMAS,
  type ProfessionalSignUpFormValues,
} from "@/schemas/validation-schemas"

import { registerProfessional, sendEmailVerificationCode, verifyEmailCode } from "../api"
import { PROFESSIONAL_SIGN_UP_STAGES } from "../data/content"
import type { ProfessionalSignUpStep } from "../types"
import { authHref, runWithErrorToast } from "../utils"
import { useAuthSubmit } from "./use-auth-submit"
import { useResendCooldown } from "./use-resend-cooldown"

const STEPS: ProfessionalSignUpStep[] = [
  "account",
  "verify",
  ...PROFESSIONAL_SIGN_UP_STAGES.map(({ stage }) => stage),
]

const FINAL_STEP = STEPS[STEPS.length - 1]

const RESEND_COOLDOWN_SECONDS = 60
const SEND_CODE_ERROR_MESSAGE = "We couldn't send your verification code. Please try again."
const VERIFY_CODE_ERROR_MESSAGE = "We couldn't verify that code. Please try again."

export function useProfessionalSignUp() {
  const [step, setStep] = useState<ProfessionalSignUpStep>("account")
  const verificationToken = useRef<string | null>(null)
  const sendCode = useMutation({ mutationFn: sendEmailVerificationCode })
  const verifyCode = useMutation({
    mutationFn: ({ email, code }: { email: string; code: string }) => verifyEmailCode(email, code),
  })
  const register = useMutation({
    mutationFn: (values: ProfessionalSignUpFormValues) =>
      registerProfessional(values, verificationToken.current ?? ""),
  })
  const { secondsLeft: resendSecondsLeft, startCooldown } =
    useResendCooldown(RESEND_COOLDOWN_SECONDS)
  const stepIndex = STEPS.indexOf(step)

  const createAccount = useAuthSubmit({
    request: register.mutateAsync,
    redirectTo: authHref("sign-in", "professional"),
    successMessage: "Application received. Please sign in to continue.",
    errorMessage: "We couldn't create your account. Please try again.",
  })

  const formik = useFormik<ProfessionalSignUpFormValues>({
    initialValues: PROFESSIONAL_SIGN_UP_INITIAL_VALUES,
    validationSchema: PROFESSIONAL_SIGN_UP_SCHEMAS[step],
    onSubmit: async (values, helpers) => {
      if (step === FINAL_STEP) return createAccount(values, helpers)

      if (step === "account") {
        verificationToken.current = null
        const isSent = await runWithErrorToast(
          () => sendCode.mutateAsync(values.emailAddress),
          SEND_CODE_ERROR_MESSAGE
        )
        if (!isSent) return
        helpers.setFieldValue("verificationCode", "", false)
        startCooldown()
      }

      if (step === "verify") {
        const isVerified = await runWithErrorToast(async () => {
          verificationToken.current = await verifyCode.mutateAsync({
            email: values.emailAddress,
            code: values.verificationCode,
          })
        }, VERIFY_CODE_ERROR_MESSAGE)
        if (!isVerified) return
      }

      goToStep(STEPS[stepIndex + 1])
    },
  })

  // Formik touches every field on submit, so untouched steps would otherwise open showing errors.
  function goToStep(target: ProfessionalSignUpStep) {
    formik.setErrors({})
    formik.setTouched({}, false)
    setStep(target)
  }

  // Once the email is verified, Back skips the code step: resubmitting the account step sends a fresh code anyway.
  function goBack() {
    goToStep(step === "personal" ? "account" : STEPS[stepIndex - 1])
  }

  async function resendCode() {
    const isSent = await runWithErrorToast(
      () => sendCode.mutateAsync(formik.values.emailAddress),
      SEND_CODE_ERROR_MESSAGE
    )
    if (!isSent) return
    startCooldown()
    toast.success(`We sent a new code to ${formik.values.emailAddress}.`)
  }

  return {
    formik,
    step,
    isFinalStep: step === FINAL_STEP,
    isFinalStepComplete: PROFESSIONAL_SIGN_UP_SCHEMAS[FINAL_STEP].isValidSync(formik.values),
    goToStep,
    goBack,
    resendCode,
    isResending: sendCode.isPending,
    resendSecondsLeft,
  }
}
