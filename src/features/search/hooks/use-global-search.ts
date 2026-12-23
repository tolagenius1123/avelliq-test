"use client"

import { keepPreviousData, useQuery } from "@tanstack/react-query"

import { useDebouncedValue } from "@/hooks/use-debounced-value"

import { search } from "../api"

const DEBOUNCE_MS = 300
/** Mirrors SearchDto on the server. */
export const MIN_QUERY_LENGTH = 2
export const MAX_QUERY_LENGTH = 100

export function useGlobalSearch(input: string) {
  const query = useDebouncedValue(input.trim(), DEBOUNCE_MS)
  const isSearchable = query.length >= MIN_QUERY_LENGTH

  return useQuery({
    queryKey: ["search", query],
    queryFn: ({ signal }) => search(query, signal),
    enabled: isSearchable,
    placeholderData: isSearchable ? keepPreviousData : undefined,
  })
}
