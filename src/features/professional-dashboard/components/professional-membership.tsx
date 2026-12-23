"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { useEffect } from "react"
import { toast } from "sonner"

import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"

import { MEMBERSHIP_PLANS } from "../data/membership-plans"
import { useChangePlan, useMembership, useMembershipPayments } from "../hooks/use-membership"
import { ViewAllLink } from "./card-heading"
import { JobsLoadError } from "./jobs-load-error"
import { MembershipPaymentsCard } from "./membership-payments-card"
import { MembershipPlanCard } from "./membership-plan-card"
import { SubscriptionDetailsCard } from "./subscription-cards"

const RECENT_PAYMENT_COUNT = 5
const PLANS_ID = "membership-plans"

/** Stripe sends new members back with ?checkout=success. */
function useCheckoutMessage() {
  const pathname = usePathname()
  const isPaid = useSearchParams().get("checkout") === "success"

  useEffect(() => {
    if (!isPaid) return
    toast.success("Your membership is active. Thank you!", { id: "membership-active" })
    window.history.replaceState(null, "", pathname)
  }, [isPaid, pathname])
}

export function ProfessionalMembership() {
  const { data: membership, isError, refetch } = useMembership()
  const payments = useMembershipPayments()
  const changePlan = useChangePlan()
  useCheckoutMessage()

  return (
    <>
      <DashboardPageHeader
        title="Membership & Plan"
        description="Manage your membership, explore available plans, and keep track of your subscription."
      />

      {isError ? (
        <JobsLoadError subject="membership" onRetry={() => refetch()} />
      ) : (
        <>
          <section
            id={PLANS_ID}
            aria-label="Membership plans"
            className="grid scroll-mt-24 grid-cols-1 gap-5 pt-3 @2xl/page:grid-cols-2 @5xl/page:grid-cols-3"
          >
            {MEMBERSHIP_PLANS.map((plan) =>
              membership ? (
                <MembershipPlanCard
                  key={plan.id}
                  plan={plan}
                  isCurrent={plan.id === membership.plan}
                  isOpening={changePlan.isPending && changePlan.variables === plan.id}
                  disabled={changePlan.isPending}
                  onChoose={() => changePlan.mutate(plan.id)}
                />
              ) : (
                <Skeleton key={plan.id} className="h-110 rounded-[12px] bg-white" />
              )
            )}
          </section>

          <div className="grid grid-cols-1 items-start gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_320px]">
            {payments.isError ? (
              <JobsLoadError subject="payments" onRetry={() => payments.refetch()} />
            ) : payments.data ? (
              <MembershipPaymentsCard
                payments={payments.data.slice(0, RECENT_PAYMENT_COUNT)}
                action={
                  payments.data.length > 0 && (
                    <ViewAllLink href={ROUTES.professionalMembershipPayments} subject="Payments" />
                  )
                }
              />
            ) : (
              <Skeleton className="h-90 rounded-[16px] bg-white" />
            )}
            {membership ? (
              <SubscriptionDetailsCard membership={membership} plansAnchorId={PLANS_ID} />
            ) : (
              <Skeleton className="h-90 rounded-[16px] bg-white" />
            )}
          </div>
        </>
      )}
    </>
  )
}
