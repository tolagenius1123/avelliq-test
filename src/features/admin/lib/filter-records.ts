import { SAMPLE_NOW } from "../data/sample-clock"
import type {
  AdminBooking,
  AdminBookingStatus,
  AdminPayment,
  AdminReview,
  AdminService,
  BookingFilters,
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
import { SERVICE_LABELS } from "./filter-professionals"
import { JOINED_OPTIONS } from "./filter-users"

const DAY_MS = 86_400_000

const DATE_FILTER_DAYS: Record<Exclude<DateJoinedFilter, "all">, number> = {
  "7-days": 7,
  "30-days": 30,
  "90-days": 90,
}

export const BOOKING_STATUS_LABELS: Record<AdminBookingStatus, string> = {
  "in-progress": "In progress",
  pending: "Pending",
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

export function statusOptions<T extends string>(labels: Record<T, string>) {
  return [
    { value: "all" as const, label: "All statuses" },
    ...(Object.entries(labels) as [T, string][]).map(([value, label]) => ({ value, label })),
  ]
}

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

export const filterBookings = (bookings: AdminBooking[], filters: BookingFilters) =>
  filterByStatusAndDate(
    bookings,
    filters,
    ({ bookedAt }) => bookedAt,
    ({ id, client, professional, service }) => [id, client, professional, SERVICE_LABELS[service]]
  )

export const filterPayments = (payments: AdminPayment[], filters: PaymentFilters) =>
  filterByStatusAndDate(
    payments,
    filters,
    ({ updatedAt }) => updatedAt,
    ({ id, bookingId, client }) => [id, bookingId, client]
  )

export const filterServices = (services: AdminService[], filters: ServiceFilters) =>
  filterByStatusAndDate(
    services,
    filters,
    ({ addedAt }) => addedAt,
    ({ name, services: offered }) => [name, offered]
  )

/** Flagged reviews lead the queue; within each group the newest comes first. */
export const filterReviews = (reviews: AdminReview[], { query, rating, status }: ReviewFilters) =>
  reviews
    .filter(
      (review) =>
        (rating === "all" || review.rating === Number(rating)) &&
        (status === "all" || review.status === status) &&
        matchesQuery(query, [
          review.text,
          review.client,
          review.professional,
          review.bookingId,
          SERVICE_LABELS[review.service],
        ])
    )
    .sort(
      (first, second) =>
        Number(second.status === "flagged") - Number(first.status === "flagged") ||
        second.submittedAt.getTime() - first.submittedAt.getTime()
    )
