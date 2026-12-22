"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { authKeys } from "@/features/auth/hooks/use-auth-queries"
import { dashboardKeys } from "@/features/dashboard/hooks/use-dashboard-queries"

import { getClientProfile, updateClientProfile } from "../api"

const clientProfileKey = ["client", "profile"] as const

export function useClientProfile() {
  return useQuery({ queryKey: clientProfileKey, queryFn: getClientProfile })
}

export function useUpdateClientProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateClientProfile,
    onSuccess: (profile) => {
      queryClient.setQueryData(clientProfileKey, profile)
      // The header shows the name and city.
      void queryClient.invalidateQueries({ queryKey: authKeys.currentUser })
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.header })
    },
  })
}
