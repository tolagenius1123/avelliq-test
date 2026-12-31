"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

/** Leaves Avelliq for a page Stripe hosts. */
export function useStripePage<Variables = void>(
  getUrl: (variables: Variables) => Promise<string>,
  errorMessage: string
) {
  return useMutation({
    mutationFn: getUrl,
    onSuccess: (url) => window.location.assign(url),
    onError: (error) => toast.error(getApiErrorMessage(error, errorMessage)),
  })
}
