import type { BookingCare, BookingStatus } from "@/features/bookings/types"
import { getCategoryLabel } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { apiClient } from "@/lib/api/api-client"

import type { Job, ProfessionalListing, ProfessionalListingUpdate } from "./types"

const MY_PROFILE_PATH = "/v1/professionals/me/profile"

export async function getMyListing() {
  const { data } = await apiClient.get<ProfessionalListing>(MY_PROFILE_PATH)
  return data
}

export async function updateMyListing(update: ProfessionalListingUpdate) {
  const { data } = await apiClient.patch<ProfessionalListing>(MY_PROFILE_PATH, update)
  return data
}

interface ProfessionalBookingResponse {
  id: string
  status: BookingStatus
  serviceCategory: CareCategorySlug
  serviceDetail: string
  location: string
  startsAt: string
  endsAt: string
  hours: number
  hourlyRate: number
  amount: number
  client: { id: string; fullName: string }
  care: Pick<BookingCare, "recipient" | "address" | "city" | "zipCode" | "notes">
}

const toJob = ({
  startsAt,
  endsAt,
  serviceCategory,
  client,
  care,
  ...booking
}: ProfessionalBookingResponse): Job => ({
  id: booking.id,
  status: booking.status,
  serviceDetail: booking.serviceDetail,
  hours: booking.hours,
  amount: booking.amount,
  service: getCategoryLabel(serviceCategory),
  start: new Date(startsAt),
  end: new Date(endsAt),
  client: { id: client.id, name: client.fullName },
  address: care.address,
  city: care.city,
  notes: care.notes,
})

/** The signed-in professional's jobs starting in [from, to). */
export async function getMyJobs(from: Date, to: Date) {
  const { data } = await apiClient.get<ProfessionalBookingResponse[]>("/v1/professional/bookings", {
    params: { from: from.toISOString(), to: to.toISOString() },
  })
  return data.map(toJob)
}
