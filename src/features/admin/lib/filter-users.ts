import type { AdminUser, DateJoinedFilter, UserFilters, UserStatus } from "../types"

const DAY_MS = 86_400_000

const JOINED_WITHIN_DAYS: Record<Exclude<DateJoinedFilter, "all">, number> = {
  "7-days": 7,
  "30-days": 30,
  "90-days": 90,
}

export const STATUS_OPTIONS: { value: UserStatus | "all"; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "suspended", label: "Suspended" },
]

export const JOINED_OPTIONS: { value: DateJoinedFilter; label: string }[] = [
  { value: "all", label: "Date joined" },
  { value: "7-days", label: "Last 7 days" },
  { value: "30-days", label: "Last 30 days" },
  { value: "90-days", label: "Last 90 days" },
]

export const INITIAL_USER_FILTERS: UserFilters = { query: "", status: "all", joined: "all" }

export const hasActiveFilters = ({ query, status, joined }: UserFilters) =>
  query.trim() !== "" || status !== "all" || joined !== "all"

export function filterUsers(users: AdminUser[], filters: UserFilters, now: Date | null) {
  const query = filters.query.trim().toLowerCase()
  const joinedAfter =
    filters.joined === "all" || !now
      ? null
      : now.getTime() - JOINED_WITHIN_DAYS[filters.joined] * DAY_MS

  return users.filter(
    (user) =>
      (!query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)) &&
      (filters.status === "all" || user.status === filters.status) &&
      (joinedAfter === null || user.joinedAt.getTime() >= joinedAfter)
  )
}
