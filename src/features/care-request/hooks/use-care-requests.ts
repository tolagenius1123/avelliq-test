"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { dashboardKeys } from "@/features/dashboard/hooks/use-dashboard-queries"
import { notificationKeys } from "@/features/notifications/hooks/use-notifications"
import { getApiErrorMessage } from "@/lib/api/api-client"

import {
  closeCareRequest,
  createCareRequest,
  getCareRequest,
  getCareRequests,
  markApplicantsViewed,
} from "../api"

export const careRequestKeys = {
  all: ["care-requests"] as const,
  list: ["care-requests", "list"] as const,
  detail: (id: string) => ["care-requests", "detail", id] as const,
}

export function useCareRequests() {
  return useQuery({ queryKey: careRequestKeys.list, queryFn: getCareRequests })
}

export function useCareRequest(id: string | undefined) {
  return useQuery({
    queryKey: careRequestKeys.detail(id ?? ""),
    queryFn: () => getCareRequest(id ?? ""),
    enabled: Boolean(id),
  })
}

function useRefreshCareRequests() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all(
      [careRequestKeys.all, dashboardKeys.overview, notificationKeys.list].map((queryKey) =>
        queryClient.invalidateQueries({ queryKey })
      )
    )
}

export function usePostCareRequest() {
  const refresh = useRefreshCareRequests()

  return useMutation({
    mutationFn: createCareRequest,
    onSuccess: () => {
      toast.success("Your care request is posted. We'll let you know when professionals apply.")
      void refresh()
    },
    onError: (error) =>
      toast.error(
        getApiErrorMessage(error, "We couldn't post your care request. Please try again.")
      ),
  })
}

export function useCloseCareRequest() {
  const refresh = useRefreshCareRequests()

  return useMutation({
    mutationFn: closeCareRequest,
    onSuccess: () => toast.success("Your care request is closed."),
    onError: (error) =>
      toast.error(
        getApiErrorMessage(error, "We couldn't close your care request. Please try again.")
      ),
    onSettled: () => void refresh(),
  })
}

/** Stops the applicants counting as new once the client has seen them. */
export function useMarkApplicantsViewed() {
  const refresh = useRefreshCareRequests()
  return useMutation({ mutationFn: markApplicantsViewed, onSuccess: () => void refresh() })
}
