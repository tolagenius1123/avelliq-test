"use client"

import { useMemo } from "react"

import { useNow } from "@/hooks/use-now"

import { createMockActivity, createMockCareRequests } from "../data/mock-dashboard"
import { useCareRequestResponses } from "../lib/care-request-store"
import { resolveCareRequestStatus } from "../lib/care-request-status"

const byStart = (first: { start: Date }, second: { start: Date }) =>
  first.start.getTime() - second.start.getTime()

export function useProfessionalActivity() {
  const now = useNow()
  const responses = useCareRequestResponses()

  return useMemo(() => {
    if (!now) return null

    const requests = createMockCareRequests(now)
      .map((request) => {
        const response = responses[request.id]
        return {
          ...request,
          status: response ?? resolveCareRequestStatus(request, now),
          isNew: request.isNew && !response,
        }
      })
      .sort(byStart)

    return {
      now,
      requests,
      pendingRequests: requests.filter(({ status }) => status === "pending"),
      activity: createMockActivity(now),
    }
  }, [now, responses])
}
