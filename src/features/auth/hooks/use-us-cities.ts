"use client"

import { useQuery } from "@tanstack/react-query"

import { US_CITY_LOADERS } from "../data/us-cities"

const NO_CITIES: string[] = []

export function useUsCities(stateCode: string) {
  const loadCities = US_CITY_LOADERS[stateCode]
  const { data, isPending } = useQuery({
    queryKey: ["us-cities", stateCode],
    queryFn: async () => (await loadCities()).default,
    enabled: Boolean(loadCities),
    staleTime: Infinity,
    gcTime: Infinity,
  })

  return { cities: data ?? NO_CITIES, isLoading: Boolean(loadCities) && isPending }
}
