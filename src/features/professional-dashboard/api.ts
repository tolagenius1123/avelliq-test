import { apiClient } from "@/lib/api/api-client"

import type { ProfessionalListing, ProfessionalListingUpdate } from "./types"

const MY_PROFILE_PATH = "/v1/professionals/me/profile"

export async function getMyListing() {
  const { data } = await apiClient.get<ProfessionalListing>(MY_PROFILE_PATH)
  return data
}

export async function updateMyListing(update: ProfessionalListingUpdate) {
  const { data } = await apiClient.patch<ProfessionalListing>(MY_PROFILE_PATH, update)
  return data
}
