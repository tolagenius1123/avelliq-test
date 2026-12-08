"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { getMyListing, updateMyListing } from "../api"

export const myListingKey = ["professionals", "me", "profile"] as const

export function useMyListing() {
  return useQuery({ queryKey: myListingKey, queryFn: getMyListing })
}

export function useUpdateMyListing() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateMyListing,
    onSuccess: (listing) => queryClient.setQueryData(myListingKey, listing),
  })
}
