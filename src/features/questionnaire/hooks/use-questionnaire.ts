"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useFormik } from "formik"
import { useState } from "react"

import { authKeys } from "@/features/auth/hooks/use-auth-queries"
import type { AuthUser } from "@/features/auth/types"
import { runWithErrorToast } from "@/features/auth/utils"
import {
  QUESTIONNAIRE_INITIAL_VALUES,
  QUESTIONNAIRE_SCHEMAS,
  type QuestionnaireFormValues,
} from "@/schemas/validation-schemas"

import { submitQuestionnaire } from "../api"
import { QUESTION_ORDER } from "../data/questions"

const ERROR_MESSAGE = "We couldn't save your answers. Please try again."

export function useQuestionnaire() {
  const queryClient = useQueryClient()
  const [stepIndex, setStepIndex] = useState(0)
  const questionKey = QUESTION_ORDER[stepIndex]
  const isFinalStep = stepIndex === QUESTION_ORDER.length - 1

  const { mutateAsync: saveAnswers } = useMutation({
    mutationFn: submitQuestionnaire,
    onSuccess: () =>
      queryClient.setQueryData<AuthUser>(
        authKeys.currentUser,
        (user) => user && { ...user, needsQuestionnaire: false }
      ),
  })

  const formik = useFormik<QuestionnaireFormValues>({
    initialValues: QUESTIONNAIRE_INITIAL_VALUES,
    validationSchema: QUESTIONNAIRE_SCHEMAS[questionKey],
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
    questionKey,
    stepIndex,
    isFinalStep,
    goBack: () => goToStep(stepIndex - 1),
  }
}
