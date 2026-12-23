"use client"

import { useQuery } from "@tanstack/react-query"

import { getUnavailableTimes } from "../api"
import { findCareKeys } from "./find-care-keys"

/** The server refuses blocked times anyway, so callers may carry on without this list if it fails. */
export function useUnavailableTimes(professionalId: string | undefined) {
  return useQuery({
    queryKey: findCareKeys.unavailableTimes(professionalId ?? ""),
    queryFn: () => getUnavailableTimes(professionalId ?? ""),
    enabled: professionalId !== undefined,
  })
}
