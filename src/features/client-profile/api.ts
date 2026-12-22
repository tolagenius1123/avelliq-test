import { apiClient } from "@/lib/api/api-client"
import type { ClientProfileFormValues } from "@/schemas/validation-schemas"

import type { ClientProfile } from "./types"

const CLIENT_PROFILE_PATH = "/v1/client/profile"

export async function getClientProfile() {
  const { data } = await apiClient.get<ClientProfile>(CLIENT_PROFILE_PATH)
  return data
}

/** Blank contact details are cleared by the API. */
export async function updateClientProfile(values: ClientProfileFormValues) {
  const { data } = await apiClient.patch<ClientProfile>(CLIENT_PROFILE_PATH, values)
  return data
}
