"use client"

import { useMutation } from "@tanstack/react-query"

import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikPasswordField } from "@/components/form/formik/formik-password-field"
import { SubmitButton } from "@/components/form/submit-button"
import { ROUTES } from "@/config/site"
import {
  RESET_PASSWORD_INITIAL_VALUES,
  resetPasswordValidationSchema,
} from "@/schemas/validation-schemas"

import { resetPassword } from "../api"
import { useAuthForm } from "../hooks/use-auth-form"

export function ResetPasswordForm({ token }: { token: string }) {
  const { mutateAsync: updatePassword } = useMutation({
    mutationFn: (password: string) => resetPassword(token, password),
  })
  const formik = useAuthForm({
    initialValues: RESET_PASSWORD_INITIAL_VALUES,
    validationSchema: resetPasswordValidationSchema,
    request: ({ password }) => updatePassword(password),
    redirectTo: ROUTES.signIn,
    successMessage: "Password updated. Please sign in with your new password.",
    errorMessage: "We couldn't reset your password. Please try again.",
  })

  return (
    <FormikForm formik={formik} aria-label="Reset password" className="flex flex-col gap-7">
      <div className="flex flex-col gap-4.5">
        <FormikPasswordField name="password" label="New Password" autoComplete="new-password" />
        <FormikPasswordField
          name="confirmPassword"
          label="Confirm New Password"
          autoComplete="new-password"
          revealable={false}
        />
        <p className="rounded-[8px] bg-background px-4 py-3 text-sm leading-[1.3] text-muted-foreground">
          Use at least 8 characters with a letter and a number. You will be signed out on your other
          devices.
        </p>
      </div>

      <SubmitButton
        size="pill-lg"
        isLoading={formik.isSubmitting}
        loadingLabel="Updating password..."
        className="w-full"
      >
        Reset Password
      </SubmitButton>
    </FormikForm>
  )
}
