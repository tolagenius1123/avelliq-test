import type { CareCategorySlug, Professional } from "@/features/professionals/types"
import { apiClient } from "@/lib/api/api-client"
import { addDays, type TimeRange } from "@/lib/date"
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
  isFeatured: boolean
  headline: string
  tagline: string
  about: string
  likes: string
  dislikes: string
  pitch: string
  isSaved: boolean
  rating: number | null
  reviewCount: number
}

interface ProfessionalSearchResponse {
  items: ProfessionalListingResponse[]
  total: number
  page: number
  pageSize: number
  pageCount: number
}

const PROFESSIONALS_PATH = "/v1/professionals"
/** Covers the 90 days ahead the server takes bookings for. */
const UNAVAILABLE_DAYS_AHEAD = 92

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

/** Times the professional has blocked. Their other bookings are not included. */
export async function getUnavailableTimes(id: string): Promise<TimeRange[]> {
  const from = new Date()
  const { data } = await apiClient.get<{ startsAt: string; endsAt: string }[]>(
    `${PROFESSIONALS_PATH}/${id}/unavailable-times`,
    {
      params: {
        from: from.toISOString(),
        to: addDays(from, UNAVAILABLE_DAYS_AHEAD).toISOString(),
      },
    }
  )
  return data.map(({ startsAt, endsAt }) => ({ start: new Date(startsAt), end: new Date(endsAt) }))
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
