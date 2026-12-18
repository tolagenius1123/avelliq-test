import { apiClient } from "@/lib/api/api-client"
import type { ProfessionalRegistrationFormValues } from "@/schemas/validation-schemas"

import type { ProfessionalDetailsAnswers } from "./types"

const ME_PATH = "/v1/professionals/me"

export async function submitProfessionalRegistration({
  isAdult,
  hasQualifications,
  screeningConsent,
  ...values
}: ProfessionalRegistrationFormValues) {
  await apiClient.put(`${ME_PATH}/registration`, {
    ...values,
    isAdult: isAdult === "yes",
    hasQualifications: hasQualifications === "yes",
    screeningConsent: screeningConsent === "yes",
  })
}

export async function getProfessionalDetails() {
  const { data } = await apiClient.get<ProfessionalDetailsAnswers>(`${ME_PATH}/details`)
  return data
}

export async function saveProfessionalDetails(answers: ProfessionalDetailsAnswers) {
  const { data } = await apiClient.put<ProfessionalDetailsAnswers>(`${ME_PATH}/details`, answers)
  return data
}
