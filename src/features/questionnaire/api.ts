import { apiClient } from "@/lib/api/api-client"
import type { QuestionnaireFormValues } from "@/schemas/validation-schemas"

export async function submitQuestionnaire(values: QuestionnaireFormValues) {
  await apiClient.put("/v1/client/questionnaire", values)
}
