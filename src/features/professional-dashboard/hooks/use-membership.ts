"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { getBillingPageUrl, getMembership, getMembershipPayments, getPlanChangeUrl } from "../api"

export const useMembership = () =>
  useQuery({ queryKey: ["professional", "membership"], queryFn: getMembership })

export const useMembershipPayments = () =>
  useQuery({ queryKey: ["professional", "membership", "payments"], queryFn: getMembershipPayments })

function useStripePage<Variables>(getUrl: (variables: Variables) => Promise<string>) {
  return useMutation({
    mutationFn: getUrl,
    onSuccess: (url) => window.location.assign(url),
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "We couldn't open billing. Please try again.")),
  })
}

/** Leaves for Stripe's checkout, or its billing page when a plan is already paid for. */
export const useChangePlan = () => useStripePage(getPlanChangeUrl)

export const useOpenBillingPage = () => useStripePage<void>(getBillingPageUrl)
