"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"

import { MEMBERSHIP_PLANS } from "../data/mock-membership"
import { useMembership } from "../hooks/use-membership"
import { ViewAllLink } from "./card-heading"
import { MembershipPaymentsCard } from "./membership-payments-card"
import { MembershipPlanCard } from "./membership-plan-card"
import { SubscriptionDetailsCard } from "./subscription-cards"

const RECENT_PAYMENT_COUNT = 5
const PLANS_ID = "membership-plans"

export function ProfessionalMembership() {
  const membership = useMembership()

  return (
    <>
      <DashboardPageHeader
        title="Membership & Plan"
        description="Manage your membership, explore available plans, and keep track of your subscription."
      />

      <section
        id={PLANS_ID}
        aria-label="Membership plans"
        className="scroll-mt-24 grid grid-cols-1 gap-5 pt-3 @2xl/page:grid-cols-2 @5xl/page:grid-cols-3"
      >
        {MEMBERSHIP_PLANS.map((plan) =>
          membership ? (
            <MembershipPlanCard
              key={plan.id}
              plan={plan}
              isCurrent={plan.id === membership.subscription.planId}
            />
          ) : (
            <Skeleton key={plan.id} className="h-110 rounded-[12px] bg-white" />
          )
        )}
      </section>

      <div className="grid grid-cols-1 gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_320px]">
        {membership ? (
          <>
            <MembershipPaymentsCard
              payments={membership.payments.slice(0, RECENT_PAYMENT_COUNT)}
              action={
                <ViewAllLink href={ROUTES.professionalMembershipPayments} subject="Payments" />
              }
            />
            <SubscriptionDetailsCard
              subscription={membership.subscription}
              plansAnchorId={PLANS_ID}
            />
          </>
        ) : (
          <>
            <Skeleton className="h-90 rounded-[16px] bg-white" />
            <Skeleton className="h-90 rounded-[16px] bg-white" />
          </>
        )}
      </div>
    </>
  )
}
