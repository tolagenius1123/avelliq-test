"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { getProfessionalDetails, saveProfessionalDetails } from "../api"

const professionalDetailsKey = ["professionals", "me", "details"] as const

export function useProfessionalDetails() {
  return useQuery({ queryKey: professionalDetailsKey, queryFn: getProfessionalDetails })
}

export function useSaveProfessionalDetails() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: saveProfessionalDetails,
    onSuccess: (answers) => queryClient.setQueryData(professionalDetailsKey, answers),
  })
}
