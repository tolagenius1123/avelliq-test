"use client"

import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useState } from "react"

import { DEFAULT_CARE_CATEGORY } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"

import { searchProfessionals } from "../api"
import { DEFAULT_CRITERIA, DEFAULT_FILTERS } from "../data/options"
import { toSearchParams } from "../lib/search-params"
import type { CareCriteria, CareFilters, CareSearch, SortOrder } from "../types"
import { findCareKeys } from "./find-care-keys"

const INITIAL_SEARCH: Omit<CareSearch, "category"> = {
  criteria: DEFAULT_CRITERIA,
  filters: DEFAULT_FILTERS,
  sort: "recommended",
  page: 1,
}

export function useCareSearch(initialCategory: CareCategorySlug = DEFAULT_CARE_CATEGORY) {
  const [search, setSearch] = useState<CareSearch>({ ...INITIAL_SEARCH, category: initialCategory })
  const { category, criteria, filters, sort } = search
  const params = toSearchParams(search)

  const results = useQuery({
    queryKey: findCareKeys.search(params),
    queryFn: () => searchProfessionals(params),
    placeholderData: keepPreviousData,
  })

  const update = (changes: Partial<CareSearch>) =>
    setSearch((current) => ({ ...current, page: 1, ...changes }))

  return {
    category,
    criteria,
    filters,
    sort,
    results,
    setCategory: (slug: CareCategorySlug) =>
      update({
        category: slug,
        criteria: { ...criteria, area: DEFAULT_CRITERIA.area },
        filters: { ...filters, careTypes: [] },
      }),
    setCriteria: (next: CareCriteria) => update({ criteria: next }),
    setFilters: (next: CareFilters) => update({ filters: next }),
    setSort: (next: SortOrder) => update({ sort: next }),
    setPage: (next: number) => update({ page: next }),
    reset: () => update({ criteria: DEFAULT_CRITERIA, filters: DEFAULT_FILTERS }),
  }
}
