import { addDays, startOfDay } from "@/lib/date"

import type { MembershipPayment, MembershipPlan, MembershipPlanId, Subscription } from "../types"

const BILLING_CYCLE_DAYS = 30
const PAYMENT_COUNT = 12

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "free",
    name: "Free Plan",
    shortName: "Free",
    tagline: "Free plan, limited access",
    monthlyPrice: 0,
    features: [
      "Up to 5 care requests",
      "Basic appointment scheduling",
      "Client records management",
      "Email support",
      "2 job posts",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    shortName: "Standard",
    tagline: "For professionals getting started",
    monthlyPrice: 199,
    features: [
      "Professional profile",
      "Access to care requests",
      "Booking management",
      "Client messaging",
      "Earnings overview",
      "Live tracking",
    ],
  },
  {
    id: "premium",
    name: "Premium Plan",
    shortName: "Premium",
    tagline: "For established professionals",
    monthlyPrice: 79,
    isRecommended: true,
    features: [
      "Everything in Standard",
      "Enhanced profile visibility",
      "Reduced commission",
      "Priority support",
      "Exclusive benefits",
      "Live tracking",
    ],
  },
]

export const getMembershipPlan = (planId: MembershipPlanId) =>
  MEMBERSHIP_PLANS.find(({ id }) => id === planId) ?? MEMBERSHIP_PLANS[0]

/** Monthly payments for the current plan, newest first, with the latest made today. */
export function createMockMembership(now: Date) {
  const today = startOfDay(now)
  const plan = getMembershipPlan("standard")

  const payments: MembershipPayment[] = Array.from({ length: PAYMENT_COUNT }, (_, index) => ({
    id: `AV${String(12_344_567 - index * 1_031)}`,
    paidAt: addDays(today, -index * BILLING_CYCLE_DAYS),
    planId: plan.id,
    amount: plan.monthlyPrice,
  }))

  const subscription: Subscription = {
    planId: plan.id,
    status: "active",
    billingFrequency: "Monthly",
    nextBillingDate: addDays(today, BILLING_CYCLE_DAYS),
    paymentMethod: { brand: "Visa", last4: "4242", expiry: "08/28" },
  }

  return { payments, subscription }
}
