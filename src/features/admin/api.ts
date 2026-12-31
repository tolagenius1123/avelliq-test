import { toReview, type ReviewResponse } from "@/features/reviews/lib/to-review"
import { apiClient } from "@/lib/api/api-client"

import { parseCalendarDay } from "./lib/format"
import type {
  AdminActivity,
  AdminBooking,
  AdminBookingDetail,
  AdminPage,
  AdminPayment,
  AdminProfessional,
  AdminProfessionalDetail,
  AdminReport,
  AdminReview,
  AdminUser,
  AdminUserDetail,
  ApplicationDecision,
  BookingEvent,
  BookingFilters,
  BookingMetrics,
  GrowthPoint,
  OverviewPeriod,
  OverviewTotal,
  OverviewTotals,
  PaymentFilters,
  PaymentMetrics,
  ProfessionalFilters,
  ProfessionalMetrics,
  ReportPeriod,
  ReviewFilters,
  ReviewMetrics,
  ReviewStatus,
  ServicePerformance,
  TopService,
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

/** Directory searches are POSTs, so the names and emails admins look for stay out of URLs. */
const searchBody = (query: string, page: number) => ({
  query: query.trim() || undefined,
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
  const { data } = await apiClient.post<AdminPage<UserResponse>>(`${ADMIN_PATH}/users/search`, {
    ...searchBody(filters.query, page),
    status: allToUndefined(filters.status),
    joined: allToUndefined(filters.joined),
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

export async function setSuspension(id: string, suspended: boolean) {
  await apiClient.put(`${ADMIN_PATH}/users/${id}/suspension`, { suspended })
}

export async function getAdminProfessionals(
  filters: ProfessionalFilters,
  page: number
): Promise<AdminPage<AdminProfessional>> {
  const { data } = await apiClient.post<AdminPage<ProfessionalResponse>>(
    `${ADMIN_PATH}/professionals/search`,
    {
      ...searchBody(filters.query, page),
      service: allToUndefined(filters.service),
      verification: allToUndefined(filters.verification),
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

export async function decideApplication(id: string, decision: ApplicationDecision) {
  await apiClient.put(`${ADMIN_PATH}/professionals/${id}/application`, { decision })
}

interface BookingResponse extends Omit<AdminBooking, "amount" | "bookedAt"> {
  totalCents: number
  bookedAt: string
}

interface BookingDetailResponse
  extends
    BookingResponse,
    Pick<
      AdminBookingDetail,
      "serviceDetail" | "location" | "hours" | "hourlyRate" | "paymentMethod"
    > {
  startsAt: string
  endsAt: string
  careAmountCents: number
  serviceFeeCents: number
  paidAt: string | null
  refundedAt: string | null
}

interface BookingMetricsResponse extends Omit<BookingMetrics, "latestEvent"> {
  latestEvent: (Omit<BookingEvent, "at"> & { at: string }) | null
}

const toDollars = (cents: number) => cents / 100

const toBooking = ({ totalCents, bookedAt, ...booking }: BookingResponse): AdminBooking => ({
  ...booking,
  amount: toDollars(totalCents),
  bookedAt: toDate(bookedAt),
})

export async function getAdminBookings(
  filters: BookingFilters,
  page: number
): Promise<AdminPage<AdminBooking>> {
  const { data } = await apiClient.post<AdminPage<BookingResponse>>(
    `${ADMIN_PATH}/bookings/search`,
    {
      ...searchBody(filters.query, page),
      status: allToUndefined(filters.status),
      booked: allToUndefined(filters.date),
    }
  )
  return { ...data, items: data.items.map(toBooking) }
}

export async function getAdminBookingMetrics(): Promise<BookingMetrics> {
  const { data } = await apiClient.get<BookingMetricsResponse>(`${ADMIN_PATH}/bookings/metrics`)
  return { ...data, latestEvent: data.latestEvent && withDate(data.latestEvent) }
}

export async function getAdminBooking(id: string): Promise<AdminBookingDetail> {
  const { data } = await apiClient.get<BookingDetailResponse>(`${ADMIN_PATH}/bookings/${id}`)
  const { careAmountCents, serviceFeeCents, ...booking } = data
  return {
    ...booking,
    ...toBooking(data),
    startsAt: toDate(data.startsAt),
    endsAt: toDate(data.endsAt),
    careAmount: toDollars(careAmountCents),
    serviceFee: toDollars(serviceFeeCents),
    paidAt: toOptionalDate(data.paidAt),
    refundedAt: toOptionalDate(data.refundedAt),
  }
}

export async function cancelAdminBooking(id: string, refund: boolean) {
  await apiClient.post(`${ADMIN_PATH}/bookings/${id}/cancel`, { refund })
}

type PaymentDates = "createdAt" | "paidAt" | "refundedAt" | "failedAt"

interface PaymentResponse extends Omit<AdminPayment, "amount" | PaymentDates> {
  amountCents: number
  createdAt: string
  paidAt: string | null
  refundedAt: string | null
  failedAt: string | null
}

const toPayment = ({ amountCents, ...payment }: PaymentResponse): AdminPayment => ({
  ...payment,
  amount: toDollars(amountCents),
  createdAt: toDate(payment.createdAt),
  paidAt: toOptionalDate(payment.paidAt),
  refundedAt: toOptionalDate(payment.refundedAt),
  failedAt: toOptionalDate(payment.failedAt),
})

export async function getAdminPayments(
  filters: PaymentFilters,
  page: number
): Promise<AdminPage<AdminPayment>> {
  const { data } = await apiClient.post<AdminPage<PaymentResponse>>(
    `${ADMIN_PATH}/payments/search`,
    {
      ...searchBody(filters.query, page),
      status: allToUndefined(filters.status),
      created: allToUndefined(filters.date),
    }
  )
  return { ...data, items: data.items.map(toPayment) }
}

export async function getAdminPaymentMetrics(): Promise<PaymentMetrics> {
  const { data } = await apiClient.get<{
    collectedCents: number
    pendingCents: number
    refundedCents: number
    failedCount: number
  }>(`${ADMIN_PATH}/payments/metrics`)
  return {
    collected: toDollars(data.collectedCents),
    pending: toDollars(data.pendingCents),
    refunded: toDollars(data.refundedCents),
    failedCount: data.failedCount,
  }
}

type AdminReviewResponse = ReviewResponse &
  Pick<AdminReview, "bookingId" | "service" | "client" | "professional" | "status"> & {
    report: { reason: string; at: string } | null
    moderatedAt: string | null
  }

const toAdminReview = (review: AdminReviewResponse): AdminReview => ({
  ...toReview(review),
  bookingId: review.bookingId,
  service: review.service,
  client: review.client,
  professional: review.professional,
  status: review.status,
  report: review.report && withDate(review.report),
  moderatedAt: toOptionalDate(review.moderatedAt),
})

export async function getAdminReviews(
  filters: ReviewFilters,
  page: number
): Promise<AdminPage<AdminReview>> {
  const { data } = await apiClient.post<AdminPage<AdminReviewResponse>>(
    `${ADMIN_PATH}/reviews/search`,
    {
      ...searchBody(filters.query, page),
      rating: filters.rating === "all" ? undefined : Number(filters.rating),
      status: allToUndefined(filters.status),
    }
  )
  return { ...data, items: data.items.map(toAdminReview) }
}

export async function getAdminReviewMetrics(): Promise<ReviewMetrics> {
  const { data } = await apiClient.get<ReviewMetrics>(`${ADMIN_PATH}/reviews/metrics`)
  return data
}

export async function moderateReview(id: string, status: Exclude<ReviewStatus, "flagged">) {
  await apiClient.put(`${ADMIN_PATH}/reviews/${id}/status`, { status })
}

export async function getOverviewTotals(period: OverviewPeriod): Promise<OverviewTotals> {
  const { data } = await apiClient.get<
    Omit<OverviewTotals, "revenue"> & { revenueCents: OverviewTotal }
  >(`${ADMIN_PATH}/overview/totals`, { params: { period } })
  const { revenueCents, ...totals } = data
  return { ...totals, revenue: { ...revenueCents, value: toDollars(revenueCents.value) } }
}

export async function getPlatformGrowth(period: OverviewPeriod): Promise<GrowthPoint[]> {
  const { data } = await apiClient.get<(Omit<GrowthPoint, "revenue"> & { revenueCents: number })[]>(
    `${ADMIN_PATH}/overview/growth`,
    { params: { period } }
  )
  return data.map(({ revenueCents, ...point }) => ({ ...point, revenue: toDollars(revenueCents) }))
}

export async function getTopServices() {
  const { data } = await apiClient.get<TopService[]>(`${ADMIN_PATH}/overview/top-services`)
  return data
}

type PaymentActivity = Extract<AdminActivity, { kind: "payment" }>
type OtherActivity = Exclude<AdminActivity, PaymentActivity>
/** The conditional type keeps each kind of activity separate, which a plain Omit would merge. */
type WithoutDate<T> = T extends unknown ? Omit<T, "at"> : never
type ActivityResponse = (
  WithoutDate<OtherActivity> | (Omit<PaymentActivity, "at" | "amount"> & { amountCents: number })
) & { at: string }

export async function getAdminActivity(): Promise<AdminActivity[]> {
  const { data } = await apiClient.get<ActivityResponse[]>(`${ADMIN_PATH}/overview/activity`)
  return data.map((item) => {
    if (item.kind !== "payment") return withDate(item)
    const { amountCents, ...payment } = item
    return { ...withDate(payment), amount: toDollars(amountCents) }
  })
}

type ReportPeriodResponse = Omit<ReportPeriod, "start" | "end" | "services"> & {
  start: string
  end: string
  services: (Omit<ServicePerformance, "grossValue"> & { grossCents: number })[]
}

const toReportPeriod = ({ start, end, services, ...period }: ReportPeriodResponse) => ({
  ...period,
  start: parseCalendarDay(start),
  end: parseCalendarDay(end),
  services: services.map(({ grossCents, ...service }) => ({
    ...service,
    grossValue: toDollars(grossCents),
  })),
})

/** `end` is the report's last day in Central Time, e.g. "2026-12-31". */
export async function getAdminReport(end: string): Promise<AdminReport> {
  const { data } = await apiClient.get<Record<keyof AdminReport, ReportPeriodResponse>>(
    `${ADMIN_PATH}/reports`,
    { params: { end } }
  )
  return { current: toReportPeriod(data.current), prior: toReportPeriod(data.prior) }
}
