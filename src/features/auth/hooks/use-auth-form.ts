"use client"

import { useFormik, type FormikValues } from "formik"
import type { AnyObjectSchema } from "yup"

import { useAuthSubmit, type AuthSubmitOptions } from "./use-auth-submit"

interface UseAuthFormOptions<TValues extends FormikValues, TResult> extends AuthSubmitOptions<
  TValues,
  TResult
> {
  initialValues: TValues
  validationSchema: AnyObjectSchema
}

export function useAuthForm<TValues extends FormikValues, TResult = void>({
  initialValues,
  validationSchema,
  ...submitOptions
}: UseAuthFormOptions<TValues, TResult>) {
  const onSubmit = useAuthSubmit(submitOptions)

  return useFormik<TValues>({ initialValues, validationSchema, onSubmit })
}
