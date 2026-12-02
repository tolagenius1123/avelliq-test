"use client"

import type { FormikHelpers, FormikValues } from "formik"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

export interface AuthSubmitOptions<TValues extends FormikValues, TResult> {
  request: (values: TValues) => Promise<TResult>
  redirectTo: string | ((result: TResult) => string)
  successMessage: string
  errorMessage: string
}

export function useAuthSubmit<TValues extends FormikValues, TResult = void>({
  request,
  redirectTo,
  successMessage,
  errorMessage,
}: AuthSubmitOptions<TValues, TResult>) {
  const router = useRouter()

  return async (values: TValues, { resetForm }: FormikHelpers<TValues>) => {
    try {
      const result = await request(values)
      toast.success(successMessage)
      resetForm()
      router.push(typeof redirectTo === "function" ? redirectTo(result) : redirectTo)
    } catch (error) {
      console.error(errorMessage, error)
      toast.error(getApiErrorMessage(error, errorMessage))
    }
  }
}
