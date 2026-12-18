"use client"

import { QUESTIONNAIRE_INITIAL_VALUES, QUESTIONNAIRE_SCHEMAS } from "@/schemas/validation-schemas"

import { submitQuestionnaire } from "../api"
import { CLIENT_QUESTIONS } from "../data/client-questions"
import { useCompleteQuestionnaire } from "../hooks/use-questionnaire"
import { Questionnaire } from "./questionnaire"

export function ClientQuestionnaire() {
  const completeQuestionnaire = useCompleteQuestionnaire()

  return (
    <Questionnaire
      steps={CLIENT_QUESTIONS}
      schemas={QUESTIONNAIRE_SCHEMAS}
      initialValues={QUESTIONNAIRE_INITIAL_VALUES}
      submit={submitQuestionnaire}
      onSaved={completeQuestionnaire}
      header={{ tagline: "A life, thoughtfully supported." }}
      progressLabel="Your personalized experience"
      submitLabel="Go to my dashboard"
    />
  )
}
