import type { CareCategorySlug } from "@/features/professionals/types"

import type { ProfessionalSearchParams } from "../types"

export const findCareKeys = {
  searches: ["professionals", "search"] as const,
  search: (params: ProfessionalSearchParams) => ["professionals", "search", params] as const,
  listings: ["professionals", "listing"] as const,
  listing: (id: string) => ["professionals", "listing", id] as const,
  unavailableTimes: (id: string) => ["professionals", "unavailable-times", id] as const,
  areas: (category: CareCategorySlug) => ["professionals", "areas", category] as const,
}
