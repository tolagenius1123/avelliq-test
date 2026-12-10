import { apiClient } from "@/lib/api/api-client"

import type {
  AdminPage,
  AdminProfessional,
  AdminProfessionalDetail,
  AdminUser,
  AdminUserDetail,
  ProfessionalFilters,
  ProfessionalMetrics,
  UserFilters,
  UserMetrics,
} from "./types"

const ADMIN_PATH = "/v1/admin"

export const ADMIN_PAGE_SIZE = 8

type WithJoinedAt<T> = Omit<T, "joinedAt"> & { joinedAt: string }

type UserResponse = WithJoinedAt<AdminUser>

interface UserDetailResponse extends Omit<
  AdminUserDetail,
  "joinedAt" | "lastActiveAt" | "upcomingBooking" | "activity"
> {
  joinedAt: string
  lastActiveAt: string | null
  upcomingBooking: { service: string; startsAt: string } | null
  activity: (Omit<AdminUserDetail["activity"][number], "at"> & { at: string })[]
}

type ProfessionalResponse = WithJoinedAt<AdminProfessional>

interface ProfessionalDetailResponse extends Omit<
  AdminProfessionalDetail,
  "joinedAt" | "credentials" | "activity"
> {
  joinedAt: string
  credentials: (Omit<AdminProfessionalDetail["credentials"][number], "at"> & {
    at: string | null
  })[]
  activity: (Omit<AdminProfessionalDetail["activity"][number], "at"> & { at: string })[]
}

const toDate = (value: string) => new Date(value)
const toOptionalDate = (value: string | null) => (value ? new Date(value) : null)
const withDate = <T extends { at: string }>(item: T) => ({ ...item, at: toDate(item.at) })

const pageParams = (query: string, page: number) => ({
  q: query.trim() || undefined,
  page,
  pageSize: ADMIN_PAGE_SIZE,
})

const allToUndefined = <T extends string>(value: T | "all") => (value === "all" ? undefined : value)

const toUser = (user: UserResponse): AdminUser => ({ ...user, joinedAt: toDate(user.joinedAt) })

const toProfessional = (professional: ProfessionalResponse): AdminProfessional => ({
  ...professional,
  joinedAt: toDate(professional.joinedAt),
})

export async function getAdminUsers(
  filters: UserFilters,
  page: number
): Promise<AdminPage<AdminUser>> {
  const { data } = await apiClient.get<AdminPage<UserResponse>>(`${ADMIN_PATH}/users`, {
    params: {
      ...pageParams(filters.query, page),
      status: allToUndefined(filters.status),
      joined: allToUndefined(filters.joined),
    },
  })
  return { ...data, items: data.items.map(toUser) }
}

export async function getAdminUserMetrics(): Promise<UserMetrics> {
  const { data } = await apiClient.get<UserMetrics>(`${ADMIN_PATH}/users/metrics`)
  return data
}

export async function getAdminUser(id: string): Promise<AdminUserDetail> {
  const { data } = await apiClient.get<UserDetailResponse>(`${ADMIN_PATH}/users/${id}`)
  return {
    ...data,
    joinedAt: toDate(data.joinedAt),
    lastActiveAt: toOptionalDate(data.lastActiveAt),
    upcomingBooking: data.upcomingBooking && {
      service: data.upcomingBooking.service,
      startsAt: toDate(data.upcomingBooking.startsAt),
    },
    activity: data.activity.map(withDate),
  }
}

export async function getAdminProfessionals(
  filters: ProfessionalFilters,
  page: number
): Promise<AdminPage<AdminProfessional>> {
  const { data } = await apiClient.get<AdminPage<ProfessionalResponse>>(
    `${ADMIN_PATH}/professionals`,
    {
      params: {
        ...pageParams(filters.query, page),
        service: allToUndefined(filters.service),
        verification: allToUndefined(filters.verification),
      },
    }
  )
  return { ...data, items: data.items.map(toProfessional) }
}

export async function getAdminProfessionalMetrics(): Promise<ProfessionalMetrics> {
  const { data } = await apiClient.get<ProfessionalMetrics>(`${ADMIN_PATH}/professionals/metrics`)
  return data
}

export async function getAdminProfessional(id: string): Promise<AdminProfessionalDetail> {
  const { data } = await apiClient.get<ProfessionalDetailResponse>(
    `${ADMIN_PATH}/professionals/${id}`
  )
  return {
    ...data,
    joinedAt: toDate(data.joinedAt),
    credentials: data.credentials.map((credential) => ({
      ...credential,
      at: toOptionalDate(credential.at),
    })),
    activity: data.activity.map(withDate),
  }
}
