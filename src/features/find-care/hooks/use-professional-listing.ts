"use client"

import { useQuery } from "@tanstack/react-query"

import type { CareCategorySlug } from "@/features/professionals/types"

import { getProfessionalListing, getServiceAreas } from "../api"
import { findCareKeys } from "./find-care-keys"

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** Old links may carry ids that were never real professionals; those are not fetched. */
export function useProfessionalListing(id: string | undefined) {
  return useQuery({
    queryKey: findCareKeys.listing(id ?? ""),
    queryFn: () => getProfessionalListing(id ?? ""),
    enabled: id !== undefined && UUID_PATTERN.test(id),
  })
}

export function useServiceAreas(category: CareCategorySlug) {
  return useQuery({ queryKey: findCareKeys.areas(category), queryFn: () => getServiceAreas(category) })
}
