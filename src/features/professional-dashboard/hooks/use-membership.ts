"use client"

import { useQuery } from "@tanstack/react-query"

import { getBillingPageUrl, getMembership, getMembershipPayments, getPlanChangeUrl } from "../api"
import { useStripePage } from "./use-stripe-page"

export const useMembership = () =>
  useQuery({ queryKey: ["professional", "membership"], queryFn: getMembership })

export const useMembershipPayments = () =>
  useQuery({ queryKey: ["professional", "membership", "payments"], queryFn: getMembershipPayments })

const ERROR_MESSAGE = "We couldn't open billing. Please try again."

/** Leaves for Stripe's checkout, or its billing page when a plan is already paid for. */
export const useChangePlan = () => useStripePage(getPlanChangeUrl, ERROR_MESSAGE)

export const useOpenBillingPage = () => useStripePage(getBillingPageUrl, ERROR_MESSAGE)
