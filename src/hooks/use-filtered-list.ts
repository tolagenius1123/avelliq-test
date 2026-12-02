"use client"

import { useState } from "react"

import { paginate } from "@/lib/pagination"

interface FilteredListOptions<TItem, TFilters> {
  items: TItem[]
  initialFilters: TFilters
  pageSize: number
  filter: (items: TItem[], filters: TFilters) => TItem[]
}

/** Filter changes return to the first page so the visitor never lands on an empty one. */
export function useFilteredList<TItem, TFilters>({
  items,
  initialFilters,
  pageSize,
  filter,
}: FilteredListOptions<TItem, TFilters>) {
  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)

  const update = (changes: Partial<TFilters>) => {
    setFilters((current) => ({ ...current, ...changes }))
    setPage(1)
  }

  return {
    filters,
    update,
    setPage,
    slice: paginate(filter(items, filters), page, pageSize),
  }
}
