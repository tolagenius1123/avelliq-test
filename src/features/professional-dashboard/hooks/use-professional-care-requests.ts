"use client"

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import {
  applyToCareRequest,
  getProfessionalCareRequests,
  withdrawCareRequestApplication,
} from "@/features/care-request/api"
import type { ProfessionalCareRequestView } from "@/features/care-request/types"
import { getApiErrorMessage } from "@/lib/api/api-client"

const professionalCareRequestKeys = {
  all: ["professional", "care-requests"] as const,
  page: (view: ProfessionalCareRequestView, page: number) =>
    ["professional", "care-requests", view, page] as const,
}

export function useProfessionalCareRequests(view: ProfessionalCareRequestView, page = 1) {
  return useQuery({
    queryKey: professionalCareRequestKeys.page(view, page),
    queryFn: () => getProfessionalCareRequests(view, page),
    placeholderData: keepPreviousData,
  })
}

function useCareRequestMutation<Variables, Result>(
  mutationFn: (variables: Variables) => Promise<Result>,
  successMessage: string,
  errorMessage: string
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => toast.success(successMessage),
    onError: (error) => toast.error(getApiErrorMessage(error, errorMessage)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: professionalCareRequestKeys.all }),
  })
}

export const useApplyToCareRequest = () =>
  useCareRequestMutation(
    ({ id, message }: { id: string; message: string }) => applyToCareRequest(id, message),
    "Your application was sent. The client can now see your profile.",
    "We couldn't send your application. Please try again."
  )

export const useWithdrawApplication = () =>
  useCareRequestMutation(
    withdrawCareRequestApplication,
    "Your application was withdrawn.",
    "We couldn't withdraw your application. Please try again."
  )
