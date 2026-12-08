"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { dashboardKeys } from "@/features/dashboard/hooks/use-dashboard-queries"
import { getApiErrorMessage } from "@/lib/api/api-client"
import type { PageSlice } from "@/lib/pagination"

import { setProfessionalSaved } from "../api"
import type { ListedProfessional } from "../types"
import { findCareKeys } from "./find-care-keys"

interface ToggleSaved {
  id: string
  isSaved: boolean
}

/** Flips the heart at once everywhere the professional is cached, and rolls back if the save fails. */
export function useToggleSaved() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, isSaved }: ToggleSaved) => setProfessionalSaved(id, isSaved),
    onMutate: async ({ id, isSaved }) => {
      const filters = { queryKey: ["professionals"] }
      await queryClient.cancelQueries(filters)
      const snapshot = queryClient.getQueriesData(filters)
      const mark = (professional: ListedProfessional) =>
        professional.id === id ? { ...professional, isSaved } : professional

      queryClient.setQueriesData<PageSlice<ListedProfessional>>(
        { queryKey: findCareKeys.searches },
        (slice) => slice && { ...slice, items: slice.items.map(mark) }
      )
      queryClient.setQueriesData<ListedProfessional>(
        { queryKey: findCareKeys.listings },
        (professional) => professional && mark(professional)
      )
      return { snapshot }
    },
    onError: (error, _variables, context) => {
      context?.snapshot.forEach(([key, data]) => queryClient.setQueryData(key, data))
      toast.error(getApiErrorMessage(error, "Couldn't update your saved professionals."))
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: dashboardKeys.overview }),
  })
}
