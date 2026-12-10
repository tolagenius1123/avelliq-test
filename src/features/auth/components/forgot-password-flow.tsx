"use client"

import { useMutation } from "@tanstack/react-query"
import { useFormik } from "formik"
import Link from "next/link"
import { useState } from "react"

import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { SubmitButton } from "@/components/form/submit-button"
import { Button, buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { cn } from "@/lib/utils"
import {
  FORGOT_PASSWORD_INITIAL_VALUES,
  forgotPasswordValidationSchema,
  type ForgotPasswordFormValues,
} from "@/schemas/validation-schemas"

import { requestPasswordReset } from "../api"
import { PASSWORD_RECOVERY_CONTENT } from "../data/content"
import { runWithErrorToast } from "../utils"
import { AuthHeader } from "./auth-header"

const SEND_LINK_ERROR_MESSAGE = "We couldn't send the reset link. Please try again."

export function ForgotPasswordFlow() {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const { mutateAsync: sendResetLink } = useMutation({ mutationFn: requestPasswordReset })

  const formik = useFormik<ForgotPasswordFormValues>({
    initialValues: FORGOT_PASSWORD_INITIAL_VALUES,
    validationSchema: forgotPasswordValidationSchema,
    onSubmit: async ({ emailAddress }) => {
      const isSent = await runWithErrorToast(
        () => sendResetLink(emailAddress),
        SEND_LINK_ERROR_MESSAGE
      )
      if (isSent) setSentTo(emailAddress.trim())
    },
  })

  if (sentTo) {
    return (
      <>
        <AuthHeader {...PASSWORD_RECOVERY_CONTENT.sent} />
        <p
          role="status"
          className="rounded-[8px] bg-background px-4 py-3 text-sm leading-[1.4] text-muted-foreground"
        >
          If an account exists for{" "}
          <span className="font-semibold wrap-break-word text-ink-strong">{sentTo}</span>, a reset
          link is on its way. It expires in 1 hour, so check your spam folder if you can&apos;t find
          it.
        </p>
        <div className="flex flex-col gap-4">
          <Link href={ROUTES.signIn} className={cn(buttonVariants({ size: "pill-lg" }), "w-full")}>
            Back to Sign In
          </Link>
          <Button
            variant="link"
            onClick={() => setSentTo(null)}
            className="h-auto self-center border-0 p-0 text-sm font-semibold"
          >
            Use a different email
          </Button>
        </div>
      </>
    )
  }

  return (
    <>
      <AuthHeader {...PASSWORD_RECOVERY_CONTENT.forgot} />
      <FormikForm
        formik={formik}
        aria-label="Request a password reset link"
        className="flex flex-col gap-7"
      >
        <FormikInputField
          name="emailAddress"
          label="Email Address"
          type="email"
          placeholder="jane@example.com"
          autoComplete="email"
        />
        <SubmitButton
          size="pill-lg"
          isLoading={formik.isSubmitting}
          loadingLabel="Sending link..."
          className="w-full"
        >
          Send Reset Link
        </SubmitButton>
      </FormikForm>
    </>
  )
}
