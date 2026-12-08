import type { CareCategorySlug, Professional } from "@/features/professionals/types"

export type ExperienceBand = "1-3" | "3-5" | "5+"
export type TrustRequirement = "verified" | "background-checked"
export type SortOrder = "recommended" | "price-asc" | "price-desc" | "experience"

export interface CareCriteria {
  query: string
  area: string
  date: Date | null
}

export interface CareFilters {
  careTypes: string[]
  hourlyRate: [min: number, max: number]
  experience: ExperienceBand[]
  trust: TrustRequirement[]
}

export interface CareSearch {
  category: CareCategorySlug
  criteria: CareCriteria
  filters: CareFilters
  sort: SortOrder
  page: number
}

export type ListedProfessional = Professional & { isSaved: boolean }

/** Query string for GET /v1/professionals; lists are comma-separated. */
export interface ProfessionalSearchParams {
  category: CareCategorySlug
  q?: string
  area?: string
  day?: number
  careTypes?: string
  minRate?: number
  maxRate?: number
  experience?: string
  verified?: boolean
  backgroundChecked?: boolean
  sort: SortOrder
  page: number
  pageSize: number
}
