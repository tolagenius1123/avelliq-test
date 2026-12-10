"use client"

import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useState } from "react"

import { useDebouncedValue } from "@/hooks/use-debounced-value"
import type { PageSlice } from "@/lib/pagination"

import {
  getAdminProfessional,
  getAdminProfessionalMetrics,
  getAdminProfessionals,
  getAdminUser,
  getAdminUserMetrics,
  getAdminUsers,
} from "../api"
import { INITIAL_PROFESSIONAL_FILTERS } from "../lib/filter-professionals"
import { INITIAL_USER_FILTERS } from "../lib/filter-users"
import type { AdminPage } from "../types"

const SEARCH_DEBOUNCE_MS = 300

export const adminKeys = {
  users: (params: unknown) => ["admin", "users", params] as const,
  userMetrics: ["admin", "users", "metrics"] as const,
  user: (id: string) => ["admin", "users", "detail", id] as const,
  professionals: (params: unknown) => ["admin", "professionals", params] as const,
  professionalMetrics: ["admin", "professionals", "metrics"] as const,
  professional: (id: string) => ["admin", "professionals", "detail", id] as const,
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
}: DirectoryOptions<TFilters, TItem>): AdminDirectory<TFilters, TItem> {
  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)
  const query = useDebouncedValue(filters.query, SEARCH_DEBOUNCE_MS)
  const requested = { ...filters, query }

  const result = useQuery({
    queryKey: queryKey({ filters: requested, page }),
    queryFn: () => fetchPage(requested, page),
    placeholderData: keepPreviousData,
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
