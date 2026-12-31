"use client"

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { toast } from "sonner"

import { useDebouncedValue } from "@/hooks/use-debounced-value"
import { getApiErrorMessage } from "@/lib/api/api-client"
import type { PageSlice } from "@/lib/pagination"

import {
  cancelAdminBooking,
  decideApplication,
  getAdminActivity,
  getAdminBooking,
  getAdminBookingMetrics,
  getAdminBookings,
  getAdminPaymentMetrics,
  getAdminPayments,
  getAdminProfessional,
  getAdminProfessionalMetrics,
  getAdminProfessionals,
  getAdminReport,
  getAdminReviewMetrics,
  getAdminReviews,
  getAdminUser,
  getAdminUserMetrics,
  getAdminUsers,
  getOverviewTotals,
  getPlatformGrowth,
  getTopServices,
  moderateReview,
  setSuspension,
} from "../api"
import { INITIAL_PROFESSIONAL_FILTERS } from "../lib/filter-professionals"
import {
  INITIAL_BOOKING_FILTERS,
  INITIAL_PAYMENT_FILTERS,
  INITIAL_REVIEW_FILTERS,
} from "../lib/filter-records"
import { INITIAL_USER_FILTERS } from "../lib/filter-users"
import type {
  AdminPage,
  AdminProfessional,
  AdminReview,
  ApplicationDecision,
  OverviewPeriod,
  SuspensionTarget,
} from "../types"

const SEARCH_DEBOUNCE_MS = 300
/** The overview, bookings, payments, reviews and reports change as people use Avelliq, so an open page keeps itself current. */
const POLL_MS = 60_000

export const adminKeys = {
  all: ["admin"] as const,
  overview: ["admin", "overview"] as const,
  users: (params: unknown) => ["admin", "users", params] as const,
  userMetrics: ["admin", "users", "metrics"] as const,
  user: (id: string) => ["admin", "users", "detail", id] as const,
  allProfessionals: ["admin", "professionals"] as const,
  professionals: (params: unknown) => ["admin", "professionals", params] as const,
  professionalMetrics: ["admin", "professionals", "metrics"] as const,
  professional: (id: string) => ["admin", "professionals", "detail", id] as const,
  bookings: (params: unknown) => ["admin", "bookings", params] as const,
  bookingMetrics: ["admin", "bookings", "metrics"] as const,
  booking: (id: string) => ["admin", "bookings", "detail", id] as const,
  payments: (params: unknown) => ["admin", "payments", params] as const,
  paymentMetrics: ["admin", "payments", "metrics"] as const,
  allReviews: ["admin", "reviews"] as const,
  reviews: (params: unknown) => ["admin", "reviews", params] as const,
  reviewMetrics: ["admin", "reviews", "metrics"] as const,
  report: (end: string) => ["admin", "reports", end] as const,
}

function toPageSlice<T>({ items, total, page, pageSize }: AdminPage<T>): PageSlice<T> {
  return {
    items,
    total,
    page,
    firstIndex: (page - 1) * pageSize,
    pageCount: Math.max(1, Math.ceil(total / pageSize)),
  }
}

interface DirectoryOptions<TFilters extends { query: string }, TItem> {
  initialFilters: TFilters
  queryKey: (params: { filters: TFilters; page: number }) => readonly unknown[]
  fetchPage: (filters: TFilters, page: number) => Promise<AdminPage<TItem>>
  refetchInterval?: number
}

export interface AdminDirectory<TFilters, TItem> {
  filters: TFilters
  update: (changes: Partial<TFilters>) => void
  setPage: (page: number) => void
  slice: PageSlice<TItem> | undefined
  isError: boolean
  isFetching: boolean
  refetch: () => void
}

/** Filter changes return to the first page; typing in search waits for a pause before fetching. */
function useAdminDirectory<TFilters extends { query: string }, TItem>({
  initialFilters,
  queryKey,
  fetchPage,
  refetchInterval,
}: DirectoryOptions<TFilters, TItem>): AdminDirectory<TFilters, TItem> {
  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)
  const query = useDebouncedValue(filters.query, SEARCH_DEBOUNCE_MS)
  const requested = { ...filters, query }

  const result = useQuery({
    queryKey: queryKey({ filters: requested, page }),
    queryFn: () => fetchPage(requested, page),
    placeholderData: keepPreviousData,
    refetchInterval,
  })

  const update = (changes: Partial<TFilters>) => {
    setFilters((current) => ({ ...current, ...changes }))
    setPage(1)
  }

  return {
    filters,
    update,
    setPage,
    slice: result.data ? toPageSlice(result.data) : undefined,
    isError: result.isError,
    isFetching: result.isFetching,
    refetch: () => void result.refetch(),
  }
}

export const useAdminUsers = () =>
  useAdminDirectory({
    initialFilters: INITIAL_USER_FILTERS,
    queryKey: adminKeys.users,
    fetchPage: getAdminUsers,
  })

export const useAdminProfessionals = () =>
  useAdminDirectory({
    initialFilters: INITIAL_PROFESSIONAL_FILTERS,
    queryKey: adminKeys.professionals,
    fetchPage: getAdminProfessionals,
  })

export const useAdminUserMetrics = () =>
  useQuery({ queryKey: adminKeys.userMetrics, queryFn: getAdminUserMetrics })

export const useAdminProfessionalMetrics = () =>
  useQuery({ queryKey: adminKeys.professionalMetrics, queryFn: getAdminProfessionalMetrics })

export const useAdminUser = (id: string | undefined) =>
  useQuery({
    queryKey: adminKeys.user(id ?? ""),
    queryFn: () => getAdminUser(id!),
    enabled: Boolean(id),
  })

export const useAdminProfessional = (id: string | undefined) =>
  useQuery({
    queryKey: adminKeys.professional(id ?? ""),
    queryFn: () => getAdminProfessional(id!),
    enabled: Boolean(id),
  })

export const useAdminBookings = () =>
  useAdminDirectory({
    initialFilters: INITIAL_BOOKING_FILTERS,
    queryKey: adminKeys.bookings,
    fetchPage: getAdminBookings,
    refetchInterval: POLL_MS,
  })

export const useAdminBookingMetrics = () =>
  useQuery({
    queryKey: adminKeys.bookingMetrics,
    queryFn: getAdminBookingMetrics,
    refetchInterval: POLL_MS,
  })

export const useAdminBooking = (id: string | undefined) =>
  useQuery({
    queryKey: adminKeys.booking(id ?? ""),
    queryFn: () => getAdminBooking(id!),
    enabled: Boolean(id),
  })

export const useAdminPayments = () =>
  useAdminDirectory({
    initialFilters: INITIAL_PAYMENT_FILTERS,
    queryKey: adminKeys.payments,
    fetchPage: getAdminPayments,
    refetchInterval: POLL_MS,
  })

export const useAdminPaymentMetrics = () =>
  useQuery({
    queryKey: adminKeys.paymentMetrics,
    queryFn: getAdminPaymentMetrics,
    refetchInterval: POLL_MS,
  })

export const useAdminReviews = () =>
  useAdminDirectory({
    initialFilters: INITIAL_REVIEW_FILTERS,
    queryKey: adminKeys.reviews,
    fetchPage: getAdminReviews,
    refetchInterval: POLL_MS,
  })

export const useAdminReviewMetrics = () =>
  useQuery({
    queryKey: adminKeys.reviewMetrics,
    queryFn: getAdminReviewMetrics,
    refetchInterval: POLL_MS,
  })

interface ReviewDecision {
  review: AdminReview
  status: "published" | "hidden"
}

function describeDecision({ review, status }: ReviewDecision) {
  if (status === "hidden") return "The review is hidden."
  return review.status === "hidden" ? "The review is public again." : "The review stays public."
}

export function useModerateReview() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ review, status }: ReviewDecision) => moderateReview(review.id, status),
    onSuccess: (_, decision) => toast.success(describeDecision(decision)),
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "We couldn't update this review. Please try again.")),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.overview })
      return queryClient.invalidateQueries({ queryKey: adminKeys.allReviews })
    },
  })
}

interface ApplicationReview {
  professional: AdminProfessional
  decision: ApplicationDecision
}

export function useDecideApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ professional, decision }: ApplicationReview) =>
      decideApplication(professional.id, decision),
    onSuccess: (_, { professional, decision }) =>
      toast.success(`${professional.name}'s application was ${decision}.`),
    onError: (error) =>
      toast.error(
        getApiErrorMessage(error, "We couldn't update this application. Please try again.")
      ),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.overview })
      return queryClient.invalidateQueries({ queryKey: adminKeys.allProfessionals })
    },
  })
}

export const useOverviewTotals = (period: OverviewPeriod) =>
  useQuery({
    queryKey: [...adminKeys.overview, "totals", period],
    queryFn: () => getOverviewTotals(period),
    refetchInterval: POLL_MS,
  })

export const usePlatformGrowth = (period: OverviewPeriod) =>
  useQuery({
    queryKey: [...adminKeys.overview, "growth", period],
    queryFn: () => getPlatformGrowth(period),
    refetchInterval: POLL_MS,
  })

export const useAdminTopServices = () =>
  useQuery({
    queryKey: [...adminKeys.overview, "top-services"],
    queryFn: getTopServices,
    refetchInterval: POLL_MS,
  })

export const useAdminActivity = () =>
  useQuery({
    queryKey: [...adminKeys.overview, "activity"],
    queryFn: getAdminActivity,
    refetchInterval: POLL_MS,
  })

export const useAdminReport = (end: string) =>
  useQuery({
    queryKey: adminKeys.report(end),
    queryFn: () => getAdminReport(end),
    refetchInterval: POLL_MS,
  })

interface SuspensionChange {
  target: SuspensionTarget
  suspended: boolean
}

export function useSetSuspension() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ target, suspended }: SuspensionChange) => setSuspension(target.id, suspended),
    onSuccess: (_, { target, suspended }) =>
      toast.success(`${target.name} was ${suspended ? "suspended" : "reactivated"}.`),
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "We couldn't update this account. Please try again.")),
    // Accounts appear on several admin pages: users, professionals and the overview.
    onSettled: () => queryClient.invalidateQueries({ queryKey: adminKeys.all }),
  })
}

export function useCancelAdminBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, refund }: { id: string; refund: boolean }) => cancelAdminBooking(id, refund),
    onSuccess: (_, { id, refund }) =>
      toast.success(`Booking #${id} was cancelled${refund ? " and refunded" : ""}.`),
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "We couldn't cancel this booking. Please try again.")),
    // Bookings, payments, user totals and the overview all count this booking.
    onSettled: () => queryClient.invalidateQueries({ queryKey: adminKeys.all }),
  })
}
