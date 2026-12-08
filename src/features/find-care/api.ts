import type { CareCategorySlug, Professional } from "@/features/professionals/types"
import { apiClient } from "@/lib/api/api-client"
import type { PageSlice } from "@/lib/pagination"

import type { ListedProfessional, ProfessionalSearchParams } from "./types"

interface ProfessionalListingResponse {
  id: string
  firstName: string
  lastName: string
  category: CareCategorySlug
  careType: string
  role: string
  hourlyRate: number
  experienceYears: number
  area: string
  availableDays: number[]
  isVerified: boolean
  isBackgroundChecked: boolean
  headline: string
  tagline: string
  about: string
  likes: string
  dislikes: string
  pitch: string
  isSaved: boolean
}

interface ProfessionalSearchResponse {
  items: ProfessionalListingResponse[]
  total: number
  page: number
  pageSize: number
  pageCount: number
}

const PROFESSIONALS_PATH = "/v1/professionals"

function toListedProfessional({
  firstName,
  lastName,
  headline,
  tagline,
  about,
  likes,
  dislikes,
  pitch,
  isSaved,
  ...listing
}: ProfessionalListingResponse): ListedProfessional {
  const professional: Professional = {
    ...listing,
    name: `${firstName} ${lastName}`,
    shortName: firstName,
    rating: null,
    reviewCount: 0,
    distanceMiles: null,
    profile: {
      headline,
      tagline,
      about,
      likes,
      dislikes,
      pitch,
      interests: [],
      gallery: [],
      reviews: [],
    },
  }
  return { ...professional, isSaved }
}

export async function searchProfessionals(
  params: ProfessionalSearchParams
): Promise<PageSlice<ListedProfessional>> {
  const { data } = await apiClient.get<ProfessionalSearchResponse>(PROFESSIONALS_PATH, { params })
  return {
    items: data.items.map(toListedProfessional),
    firstIndex: (data.page - 1) * data.pageSize,
    total: data.total,
    page: data.page,
    pageCount: data.pageCount,
  }
}

export async function getProfessionalListing(id: string) {
  const { data } = await apiClient.get<ProfessionalListingResponse>(`${PROFESSIONALS_PATH}/${id}`)
  return toListedProfessional(data)
}

export async function getServiceAreas(category: CareCategorySlug) {
  const { data } = await apiClient.get<string[]>(`${PROFESSIONALS_PATH}/areas`, {
    params: { category },
  })
  return data
}

export async function setProfessionalSaved(id: string, isSaved: boolean) {
  const path = `${PROFESSIONALS_PATH}/${id}/saved`
  await (isSaved ? apiClient.put(path) : apiClient.delete(path))
}
