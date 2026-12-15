"use client"

import { useFilteredList } from "@/hooks/use-filtered-list"

import type { AdminDirectory } from "./use-admin-queries"

interface SampleDirectoryOptions<TFilters, TItem> {
  items: TItem[]
  initialFilters: TFilters
  filter: (items: TItem[], filters: TFilters) => TItem[]
  pageSize?: number
}

const DEFAULT_PAGE_SIZE = 10

/** Stands in for the API-backed directory until these screens have endpoints, so only the hook has to change. */
export function useSampleDirectory<TFilters extends { query: string }, TItem>({
  pageSize = DEFAULT_PAGE_SIZE,
  ...options
}: SampleDirectoryOptions<TFilters, TItem>): AdminDirectory<TFilters, TItem> {
  const list = useFilteredList({ ...options, pageSize })

  return { ...list, isError: false, isFetching: false, refetch: () => undefined }
}
