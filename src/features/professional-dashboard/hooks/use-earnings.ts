"use client"

import { useQuery } from "@tanstack/react-query"

import { getLocalTimeZone } from "@/features/bookings/lib/time-zone"

import { getMyEarnings } from "../api"

export const useEarnings = () =>
  useQuery({
    queryKey: ["professional", "earnings"],
    queryFn: () => getMyEarnings(getLocalTimeZone().id),
  })
