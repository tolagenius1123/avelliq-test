"use client"

import { useMutation } from "@tanstack/react-query"

import { FieldRow } from "@/components/form/field-row"
import { FormikCheckboxField } from "@/components/form/formik/formik-checkbox-field"
import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { FormikPasswordField } from "@/components/form/formik/formik-password-field"
import { SubmitButton } from "@/components/form/submit-button"
import {
  SIGN_UP_INITIAL_VALUES,
  signUpValidationSchema,
  type SignUpFormValues,
} from "@/schemas/validation-schemas"

import { registerAccount } from "../api"
import { useAuthForm } from "../hooks/use-auth-form"
import type { AuthRole } from "../types"
import { authHref } from "../utils"
import { TermsAgreementLabel } from "./terms-agreement-label"

export function SignUpForm({ role }: { role: AuthRole }) {
  const { mutateAsync: createAccount } = useMutation({
    mutationFn: (values: SignUpFormValues) => registerAccount(role, values),
  })
  const formik = useAuthForm({
    initialValues: SIGN_UP_INITIAL_VALUES,
    validationSchema: signUpValidationSchema,
    request: createAccount,
    redirectTo: authHref("sign-in", role),
    successMessage: "Account created. Please sign in to continue.",
    errorMessage: "We couldn't create your account. Please try again.",
  })

  return (
    <FormikForm formik={formik} aria-label="Create account" className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <FormikInputField
          name="fullName"
          label="Full Name"
          placeholder="e.g. Jane Doe"
          autoComplete="name"
        />
        <FormikInputField
          name="emailAddress"
          label="Email Address"
          type="email"
          placeholder="jane@example.com"
          autoComplete="email"
        />
        <FieldRow>
          <FormikPasswordField name="password" label="Password" autoComplete="new-password" />
          <FormikPasswordField
            name="confirmPassword"
            label="Confirm Password"
            autoComplete="new-password"
            revealable={false}
          />
        </FieldRow>
      </div>

      <div className="flex flex-col gap-4">
        <FormikCheckboxField name="agreeToTerms" label={<TermsAgreementLabel />} />
        <SubmitButton
          size="pill-lg"
          isLoading={formik.isSubmitting}
          disabled={!formik.values.agreeToTerms}
          loadingLabel="Creating account..."
          className="w-full"
        >
          Create Account
        </SubmitButton>
      </div>
    </FormikForm>
  )
}
