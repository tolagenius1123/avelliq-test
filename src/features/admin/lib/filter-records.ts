import { SAMPLE_NOW } from "../data/sample-clock"
import type {
  AdminBookingStatus,
  AdminContent,
  AdminService,
  BookingFilters,
  ContentFilters,
  ContentStatus,
  ContentType,
  DateFilters,
  DateJoinedFilter,
  PaymentFilters,
  PaymentStatus,
  RatingFilter,
  ReviewFilters,
  ReviewStatus,
  ServiceFilters,
  ServiceStatus,
} from "../types"
import { JOINED_OPTIONS } from "./filter-users"

const DAY_MS = 86_400_000

const DATE_FILTER_DAYS: Record<Exclude<DateJoinedFilter, "all">, number> = {
  "7-days": 7,
  "30-days": 30,
  "90-days": 90,
}

export const BOOKING_STATUS_LABELS: Record<AdminBookingStatus, string> = {
  upcoming: "Upcoming",
  "in-progress": "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
}

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  paid: "Paid",
  pending: "Pending",
  refunded: "Refunded",
  failed: "Failed",
}

export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
  published: "Published",
  flagged: "Flagged",
  hidden: "Hidden",
}

export const SERVICE_STATUS_LABELS: Record<ServiceStatus, string> = {
  active: "Active",
  inactive: "Inactive",
}

export const CONTENT_STATUS_LABELS: Record<ContentStatus, string> = {
  published: "Published",
  scheduled: "Scheduled",
  draft: "Draft",
}

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  "website-page": "Website page",
  "help-article": "Help article",
  announcement: "Announcement",
}

export function filterOptions<T extends string>(labels: Record<T, string>, allLabel: string) {
  return [
    { value: "all" as const, label: allLabel },
    ...(Object.entries(labels) as [T, string][]).map(([value, label]) => ({ value, label })),
  ]
}

export const statusOptions = <T extends string>(labels: Record<T, string>) =>
  filterOptions(labels, "All statuses")

/** The same ranges everywhere; only the unfiltered label names the date being filtered. */
export const dateOptions = (allLabel: string) =>
  JOINED_OPTIONS.map((option) => (option.value === "all" ? { ...option, label: allLabel } : option))

export const RATING_OPTIONS: { value: RatingFilter; label: string }[] = [
  { value: "all", label: "All ratings" },
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars" },
  { value: "3", label: "3 stars" },
  { value: "2", label: "2 stars" },
  { value: "1", label: "1 star" },
]

const INITIAL_DATE_FILTERS = { query: "", status: "all", date: "all" } as const

export const INITIAL_BOOKING_FILTERS: BookingFilters = INITIAL_DATE_FILTERS
export const INITIAL_PAYMENT_FILTERS: PaymentFilters = INITIAL_DATE_FILTERS
export const INITIAL_SERVICE_FILTERS: ServiceFilters = INITIAL_DATE_FILTERS
export const INITIAL_REVIEW_FILTERS: ReviewFilters = { query: "", rating: "all", status: "all" }
export const INITIAL_CONTENT_FILTERS: ContentFilters = { query: "", type: "all", status: "all" }

/** Every word must appear somewhere in the record, in any order. IDs match with or without their "#". */
function matchesQuery(query: string, fields: string[]) {
  const text = fields.join(" ").toLowerCase()
  return query
    .toLowerCase()
    .replaceAll("#", "")
    .split(/\s+/)
    .every((word) => text.includes(word))
}

const isWithin = (date: Date, range: DateJoinedFilter) =>
  range === "all" || date.getTime() >= SAMPLE_NOW.getTime() - DATE_FILTER_DAYS[range] * DAY_MS

function filterByStatusAndDate<TStatus extends string, TItem extends { status: TStatus }>(
  items: TItem[],
  { query, status, date }: DateFilters<TStatus>,
  getDate: (item: TItem) => Date,
  getFields: (item: TItem) => string[]
) {
  return items.filter(
    (item) =>
      (status === "all" || item.status === status) &&
      isWithin(getDate(item), date) &&
      matchesQuery(query, getFields(item))
  )
}

export const filterServices = (services: AdminService[], filters: ServiceFilters) =>
  filterByStatusAndDate(
    services,
    filters,
    ({ addedAt }) => addedAt,
    ({ name, services: offered }) => [name, offered]
  )

export const filterContents = (contents: AdminContent[], { query, type, status }: ContentFilters) =>
  contents.filter(
    (content) =>
      (type === "all" || content.type === type) &&
      (status === "all" || content.status === status) &&
      matchesQuery(query, [content.title, content.path])
  )

/** Mirrors the server: a booking can be cancelled until it is over. */
export const isCancellable = ({ status }: { status: AdminBookingStatus }) =>
  status === "upcoming" || status === "in-progress"
