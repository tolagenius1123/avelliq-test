"use client"

import { Landmark } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatCurrency } from "@/lib/currency"

import { useOpenPayoutPage, usePayoutAccount } from "../hooks/use-payouts"
import type { PayoutAccount, PayoutAccountStatus } from "../types"
import { JobsLoadError } from "./jobs-load-error"

interface StatusCopy {
  label: string
  description: string
  /** Left out when there is nothing for the professional to do on Stripe. */
  action?: { label: string; page: "setup" | "dashboard" }
}

const STATUS_COPY: Record<PayoutAccountStatus, StatusCopy> = {
  "not-started": {
    label: "Not added yet",
    description: "Add your bank account with Stripe, our payment partner, to get paid.",
    action: { label: "Add Bank Account", page: "setup" },
  },
  incomplete: {
    label: "More details needed",
    description: "Stripe needs a few more details before we can pay you.",
    action: { label: "Continue Setup", page: "setup" },
  },
  "in-review": {
    label: "Being checked",
    description: "Stripe is checking your details. There is nothing you need to do right now.",
  },
  ready: {
    label: "Connected",
    description: "We send your earnings about a day after each booking ends.",
    action: { label: "Manage Payouts", page: "dashboard" },
  },
  rejected: {
    label: "Not available",
    description: "Stripe couldn't approve payouts to this account. Contact us for help.",
  },
}

function PayoutPageButton({ label, page }: NonNullable<StatusCopy["action"]>) {
  const { mutate, isPending } = useOpenPayoutPage(page)

  return (
    <Button
      variant="outline-primary"
      size="pill"
      disabled={isPending}
      aria-busy={isPending}
      onClick={() => mutate()}
      className="font-normal"
    >
      {isPending ? "Opening..." : label}
    </Button>
  )
}

function PayoutDetails({ status, awaitingPayout }: PayoutAccount) {
  const { label, description, action } = STATUS_COPY[status]

  return (
    <>
      <p className="text-base leading-[1.4] text-muted-foreground">{description}</p>
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-[8px] bg-leaf text-primary">
          <Landmark aria-hidden="true" strokeWidth={1.5} className="size-6" />
        </span>
        <dl className="flex flex-col gap-1 text-sm">
          <dt className="text-ink-strong">Bank Account</dt>
          <dd className="text-ink-body">{label}</dd>
        </dl>
      </div>
      {awaitingPayout > 0 && (
        <dl className="flex items-center justify-between gap-3 rounded-[8px] bg-background px-4 py-3 text-sm">
          <dt className="text-muted-foreground">Waiting to be paid</dt>
          <dd className="font-medium text-ink-strong">{formatCurrency(awaitingPayout)}</dd>
        </dl>
      )}
      {action && <PayoutPageButton {...action} />}
    </>
  )
}

export function PayoutMethodCard() {
  const { data: account, isError, refetch } = usePayoutAccount()

  return (
    <DashboardCard className="gap-4 rounded-[16px] px-5 py-5">
      <h2 className="font-heading text-xl leading-[1.2] text-primary">Payouts</h2>
      {account ? (
        <PayoutDetails {...account} />
      ) : isError ? (
        <JobsLoadError subject="payouts" onRetry={() => refetch()} />
      ) : (
        <Skeleton className="h-40 rounded-[8px]" />
      )}
    </DashboardCard>
  )
}
