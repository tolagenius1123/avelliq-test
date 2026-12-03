"use client"

import Link from "next/link"

import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"

import { useMembership } from "../hooks/use-membership"
import { MembershipPaymentsCard } from "./membership-payments-card"
import { ReceiptCard } from "./subscription-cards"

export function ProfessionalMembershipPayments({ receiptId }: { receiptId?: string }) {
  const membership = useMembership()
  const selected =
    membership?.payments.find(({ id }) => id === receiptId) ?? membership?.payments.at(0)

  return (
    <>
      <DashboardPageHeader
        eyebrow={
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link
              href={ROUTES.professionalMembership}
              className="underline-offset-4 hover:text-primary hover:underline"
            >
              Membership & Plan
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">Payments</span>
          </nav>
        }
        title="Payment history"
        description="Every membership payment, with a receipt for each one."
      />

      <div className="grid grid-cols-1 items-start gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_320px]">
        {membership && selected ? (
          <>
            <MembershipPaymentsCard payments={membership.payments} selectedId={selected.id} />
            <div className="order-first @5xl/page:sticky @5xl/page:top-24 @5xl/page:order-none">
              <ReceiptCard
                payment={selected}
                paymentMethod={membership.subscription.paymentMethod}
              />
            </div>
          </>
        ) : (
          <>
            <Skeleton className="h-150 rounded-[16px] bg-white" />
            <Skeleton className="h-120 rounded-[16px] bg-white" />
          </>
        )}
      </div>
    </>
  )
}
