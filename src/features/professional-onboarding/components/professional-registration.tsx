"use client"

import { useState } from "react"

import { Questionnaire } from "@/features/questionnaire/components/questionnaire"
import { useCompleteQuestionnaire } from "@/features/questionnaire/hooks/use-questionnaire"
import {
  PROFESSIONAL_REGISTRATION_INITIAL_VALUES,
  PROFESSIONAL_REGISTRATION_SCHEMAS,
} from "@/schemas/validation-schemas"

import { submitProfessionalRegistration } from "../api"
import { REGISTRATION_HEADER } from "../data/registration-content"
import { REGISTRATION_STEPS } from "../data/registration-steps"
import { VerificationNextSteps } from "./verification-next-steps"

export function ProfessionalRegistration() {
  const completeQuestionnaire = useCompleteQuestionnaire()
  const [isSubmitted, setIsSubmitted] = useState(false)

  if (isSubmitted) return <VerificationNextSteps onContinue={completeQuestionnaire} />

  return (
    <Questionnaire
      steps={REGISTRATION_STEPS}
      schemas={PROFESSIONAL_REGISTRATION_SCHEMAS}
      initialValues={PROFESSIONAL_REGISTRATION_INITIAL_VALUES}
      submit={submitProfessionalRegistration}
      onSaved={() => setIsSubmitted(true)}
      header={REGISTRATION_HEADER}
      progressLabel="Your registration"
      submitLabel="Continue to Verification"
    />
  )
}
