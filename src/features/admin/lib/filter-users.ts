import type { DateJoinedFilter, UserFilters, UserStatus } from "../types"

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

export const INITIAL_USER_FILTERS: UserFilters = {
  query: "",
  status: "all",
  joined: "all",
}

export const hasActiveFilters = ({ query, status, joined }: UserFilters) =>
  query.trim() !== "" || status !== "all" || joined !== "all"
