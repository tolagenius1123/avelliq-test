import type { BookingCare, BookingStatus } from "@/features/bookings/types"
import { getCategoryLabel } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { apiClient } from "@/lib/api/api-client"

import type {
  BlockedTime,
  Earnings,
  Job,
  Membership,
  MembershipPayment,
  MembershipPlanId,
  PayoutAccount,
  ProfessionalListing,
  ProfessionalListingUpdate,
  Subscription,
  Transaction,
} from "./types"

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
  payment: Job["payment"]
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
  payment: booking.payment,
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

interface BlockedTimeResponse {
  id: string
  startsAt: string
  endsAt: string
  isFullDay: boolean
}

const BLOCKED_TIMES_PATH = "/v1/professional/blocked-times"

const toBlockedTime = ({ startsAt, endsAt, ...blockedTime }: BlockedTimeResponse): BlockedTime => ({
  ...blockedTime,
  start: new Date(startsAt),
  end: new Date(endsAt),
})

export async function getMyBlockedTimes(from: Date, to: Date) {
  const { data } = await apiClient.get<BlockedTimeResponse[]>(BLOCKED_TIMES_PATH, {
    params: { from: from.toISOString(), to: to.toISOString() },
  })
  return data.map(toBlockedTime)
}

export async function createBlockedTime({ start, end, isFullDay }: Omit<BlockedTime, "id">) {
  const { data } = await apiClient.post<BlockedTimeResponse>(BLOCKED_TIMES_PATH, {
    startsAt: start.toISOString(),
    endsAt: end.toISOString(),
    isFullDay,
  })
  return toBlockedTime(data)
}

export async function deleteBlockedTime(id: string) {
  await apiClient.delete(`${BLOCKED_TIMES_PATH}/${id}`)
}

interface EarningsResponse {
  months: Earnings["months"]
  upcoming: { amount: number; bookings: number; nextStartsAt: string | null }
  transactions: (Pick<Transaction, "id" | "amount" | "status"> & {
    paidAt: string
    serviceCategory: CareCategorySlug
    clientName: string
  })[]
}

/** Months are split in the given zone, so totals match the dates shown on screen. */
export async function getMyEarnings(timeZone: string): Promise<Earnings> {
  const {
    data: { months, upcoming, transactions },
  } = await apiClient.get<EarningsResponse>("/v1/professional/earnings", { params: { timeZone } })

  return {
    months,
    upcoming: {
      amount: upcoming.amount,
      bookings: upcoming.bookings,
      nextStart: upcoming.nextStartsAt ? new Date(upcoming.nextStartsAt) : null,
    },
    transactions: transactions.map(({ paidAt, serviceCategory, clientName, ...transaction }) => ({
      ...transaction,
      date: new Date(paidAt),
      description: `${getCategoryLabel(serviceCategory)} - ${clientName}`,
    })),
  }
}

const PAYOUTS_PATH = "/v1/professional/payouts"

export async function getPayoutAccount() {
  const { data } = await apiClient.get<PayoutAccount>(`${PAYOUTS_PATH}/account`)
  return data
}

export async function getPayoutSetupUrl() {
  const { data } = await apiClient.post<{ url: string }>(`${PAYOUTS_PATH}/setup`)
  return data.url
}

export async function getPayoutDashboardUrl() {
  const { data } = await apiClient.post<{ url: string }>(`${PAYOUTS_PATH}/dashboard`)
  return data.url
}

const MEMBERSHIP_PATH = "/v1/professional/membership"

interface MembershipResponse {
  plan: MembershipPlanId
  subscription: (Omit<Subscription, "periodEnd"> & { periodEndsAt: string }) | null
}

export async function getMembership(): Promise<Membership> {
  const {
    data: { plan, subscription },
  } = await apiClient.get<MembershipResponse>(MEMBERSHIP_PATH)
  if (!subscription) return { plan, subscription }

  const { periodEndsAt, ...details } = subscription
  return { plan, subscription: { ...details, periodEnd: new Date(periodEndsAt) } }
}

export async function getMembershipPayments(): Promise<MembershipPayment[]> {
  const { data } = await apiClient.get<
    (Omit<MembershipPayment, "paidAt" | "planId"> & { paidAt: string; plan: MembershipPlanId })[]
  >(`${MEMBERSHIP_PATH}/payments`)
  return data.map(({ paidAt, plan, ...payment }) => ({
    ...payment,
    planId: plan,
    paidAt: new Date(paidAt),
  }))
}

export async function getPlanChangeUrl(plan: MembershipPlanId) {
  const { data } = await apiClient.post<{ url: string }>(`${MEMBERSHIP_PATH}/plan`, { plan })
  return data.url
}

export async function getBillingPageUrl() {
  const { data } = await apiClient.post<{ url: string }>(`${MEMBERSHIP_PATH}/billing`)
  return data.url
}
