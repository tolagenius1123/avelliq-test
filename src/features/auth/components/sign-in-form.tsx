"use client"

import Link from "next/link"

import { FormikCheckboxField } from "@/components/form/formik/formik-checkbox-field"
import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { FormikPasswordField } from "@/components/form/formik/formik-password-field"
import { SubmitButton } from "@/components/form/submit-button"
import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { cn } from "@/lib/utils"
import {
  LOGIN_INITIAL_VALUES,
  type LoginFormValues,
  loginValidationSchema,
} from "@/schemas/validation-schemas"

import { ROLE_LANDING_PAGES } from "../data/content"
import { useAuthForm } from "../hooks/use-auth-form"
import { useLogin } from "../hooks/use-auth-queries"
import type { UserRole } from "../types"

export function SignInForm({ accountRole }: { accountRole: UserRole }) {
  const { mutateAsync: login } = useLogin()
  const formik = useAuthForm({
    initialValues: LOGIN_INITIAL_VALUES,
    validationSchema: loginValidationSchema,
    request: (values: LoginFormValues) => login({ ...values, role: accountRole }),
    redirectTo: (user) => ROLE_LANDING_PAGES[user.role],
    successMessage: "Login successful",
    errorMessage: "Login failed. Please check your details and try again.",
  })

  return (
    <FormikForm formik={formik} aria-label="Sign in" className="flex flex-col gap-7">
      <div className="flex flex-col gap-4.5">
        <FormikInputField
          name="emailAddress"
          label="Email Address"
          type="email"
          placeholder="jane@example.com"
          autoComplete="email"
        />
        <FormikPasswordField name="password" label="Password" autoComplete="current-password" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <FormikCheckboxField
          name="rememberMe"
          label={<span className="text-sm text-muted-foreground">Remember me</span>}
          className="w-auto"
        />
        <Link
          href={ROUTES.forgotPassword}
          className={cn(buttonVariants({ variant: "link" }), "h-auto p-0 text-sm font-semibold")}
        >
          Forgot Password?
        </Link>
      </div>

      <SubmitButton
        size="pill-lg"
        isLoading={formik.isSubmitting}
        loadingLabel="Signing in..."
        className="w-full"
      >
        Sign In
      </SubmitButton>
    </FormikForm>
  )
}
