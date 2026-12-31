"use client"

import { useQuery } from "@tanstack/react-query"

import { getPayoutAccount, getPayoutDashboardUrl, getPayoutSetupUrl } from "../api"
import { useStripePage } from "./use-stripe-page"

const ERROR_MESSAGE = "We couldn't open your payout settings. Please try again."

export const usePayoutAccount = () =>
  useQuery({ queryKey: ["professional", "payouts", "account"], queryFn: getPayoutAccount })

/** Setup asks for bank and identity details; the dashboard is for accounts that already have them. */
export const useOpenPayoutPage = (page: "setup" | "dashboard") =>
  useStripePage(page === "dashboard" ? getPayoutDashboardUrl : getPayoutSetupUrl, ERROR_MESSAGE)
