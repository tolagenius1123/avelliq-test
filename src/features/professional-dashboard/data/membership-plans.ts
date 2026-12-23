import type { MembershipPlan, MembershipPlanId } from "../types"

/** Prices mirror PAID_PLANS in avelliq-server src/memberships/membership-plans.ts. */
export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "FREE",
    name: "Free Plan",
    shortName: "Free",
    tagline: "Free plan, limited access",
    monthlyPrice: 0,
    features: [
      "Profile in Find Care",
      "Apply to 5 care requests a month",
      "Bookings and calendar",
      "Client messaging",
      "Earnings overview",
      "Email support",
    ],
  },
  {
    id: "STANDARD",
    name: "Standard",
    shortName: "Standard",
    tagline: "For professionals getting started",
    monthlyPrice: 79,
    features: ["Everything in Free", "Unlimited care request applications"],
  },
  {
    id: "PREMIUM",
    name: "Premium Plan",
    shortName: "Premium",
    tagline: "For established professionals",
    monthlyPrice: 199,
    isRecommended: true,
    features: ["Everything in Standard", "Shown first in Find Care's recommended order"],
  },
]

export const getMembershipPlan = (planId: MembershipPlanId) =>
  MEMBERSHIP_PLANS.find(({ id }) => id === planId) ?? MEMBERSHIP_PLANS[0]
