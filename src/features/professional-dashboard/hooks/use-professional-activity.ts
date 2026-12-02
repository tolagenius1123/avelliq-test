"use client"

import { useMemo } from "react"

import { useNow } from "@/hooks/use-now"

import { createMockActivity, createMockCareRequests } from "../data/mock-dashboard"

export function useProfessionalActivity() {
  const now = useNow()

  return useMemo(
    () =>
      now
        ? {
            now,
            requests: createMockCareRequests(now),
            activity: createMockActivity(now),
          }
        : null,
    [now]
  )
}
