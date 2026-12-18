"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useFormik, type FormikValues } from "formik"
import { useState } from "react"
import type * as yup from "yup"

import { authKeys } from "@/features/auth/hooks/use-auth-queries"
import type { AuthUser } from "@/features/auth/types"
import { runWithErrorToast } from "@/features/auth/utils"

const ERROR_MESSAGE = "We couldn't save your answers. Please try again."

export interface UseQuestionnaireOptions<Values extends FormikValues, Key extends string> {
  stepKeys: readonly Key[]
  schemas: Record<Key, yup.AnyObjectSchema>
  initialValues: Values
  submit: (values: Values) => Promise<void>
  onSaved: () => void
}

/** Opens the dashboard by marking the signed-in user's questionnaire as answered. */
export function useCompleteQuestionnaire() {
  const queryClient = useQueryClient()
  return () =>
    queryClient.setQueryData<AuthUser>(
      authKeys.currentUser,
      (user) => user && { ...user, needsQuestionnaire: false }
    )
}

export function useQuestionnaire<Values extends FormikValues, Key extends string>({
  stepKeys,
  schemas,
  initialValues,
  submit,
  onSaved,
}: UseQuestionnaireOptions<Values, Key>) {
  const [stepIndex, setStepIndex] = useState(0)
  const stepKey = stepKeys[stepIndex]
  const isFinalStep = stepIndex === stepKeys.length - 1
  const { mutateAsync: saveAnswers } = useMutation({ mutationFn: submit, onSuccess: onSaved })

  const formik = useFormik<Values>({
    initialValues,
    validationSchema: schemas[stepKey],
    onSubmit: async (values) => {
      if (!isFinalStep) {
        goToStep(stepIndex + 1)
        return
      }
      await runWithErrorToast(() => saveAnswers(values), ERROR_MESSAGE)
    },
  })

  // Formik touches every field on submit, so untouched steps would otherwise open showing errors.
  function goToStep(target: number) {
    formik.setErrors({})
    formik.setTouched({}, false)
    setStepIndex(target)
  }

  return {
    formik,
    stepKey,
    stepIndex,
    stepCount: stepKeys.length,
    isFinalStep,
    goBack: () => goToStep(stepIndex - 1),
  }
}
