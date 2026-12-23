import { BadgeCheck, Download } from "lucide-react"
import Link from "next/link"

import { CheckListItem } from "@/components/shared/check-list-item"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatCurrency } from "@/lib/currency"
import { formatMonthDayYear, formatTime } from "@/lib/date"
import { cn } from "@/lib/utils"

import { getMembershipPlan } from "../data/membership-plans"
import { describeCard, describeSubscription } from "../lib/membership"
import type { Membership, MembershipPayment } from "../types"
import { BillingPageButton } from "./billing-page-button"
import { CardHeading } from "./card-heading"

function DetailList({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="flex flex-col divide-y-[0.5px] divide-stroke/60 text-sm leading-[1.3]">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-4 py-2.5">
          <dt className="text-ink-body">{label}</dt>
          <dd className="text-right text-ink-strong">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

interface SubscriptionDetailsCardProps {
  membership: Membership
  plansAnchorId: string
}

export function SubscriptionDetailsCard({
  membership: { plan, subscription },
  plansAnchorId,
}: SubscriptionDetailsCardProps) {
  const details = subscription && describeSubscription(subscription)

  return (
    <DashboardCard className="gap-4 rounded-[16px]">
      <CardHeading title="Subscription Details" />
      <div className="flex flex-col gap-5 px-(--card-spacing)">
        <DetailList
          rows={[
            { label: "Current plan", value: getMembershipPlan(plan).shortName },
            ...(subscription && details
              ? [
                  { label: "Subscription status", value: details.statusLabel },
                  { label: "Billing frequency", value: "Monthly" },
                  { label: details.dateLabel, value: details.date },
                  { label: "Payment method", value: describeCard(subscription.paymentMethod) },
                ]
              : []),
          ]}
        />
        <div className="flex flex-col gap-2.5">
          <Link
            href={`#${plansAnchorId}`}
            className={cn(buttonVariants(), "h-11 rounded-full text-base font-normal")}
          >
            Change plan
          </Link>
          {subscription && (
            <BillingPageButton className="h-11 rounded-full text-base font-normal">
              {subscription.status === "ending" ? "Keep membership" : "Update payment method"}
            </BillingPageButton>
          )}
        </div>
      </div>
    </DashboardCard>
  )
}

interface ReceiptCardProps {
  payment: MembershipPayment
}

export function ReceiptCard({ payment }: ReceiptCardProps) {
  const plan = getMembershipPlan(payment.planId)

  return (
    <DashboardCard aria-labelledby="receipt-title" className="gap-0 rounded-[16px] px-5 py-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-mint text-success">
          <BadgeCheck aria-hidden="true" strokeWidth={1.5} className="size-7" />
        </span>
        <h2 id="receipt-title" className="text-lg leading-[1.3] font-medium text-ink-strong">
          Payment successful
        </h2>
        <p className="text-xs text-muted-foreground">
          Thank you! Enjoy your {plan.shortName.toLowerCase()} membership.
        </p>
      </div>

      <DetailList
        rows={[
          { label: "Bill number", value: payment.id },
          {
            label: "Date and time",
            value: `${formatMonthDayYear(payment.paidAt)}, ${formatTime(payment.paidAt)}`,
          },
        ]}
      />
      <Separator className="my-3 bg-stroke/60" />

      <ul
        aria-label={`${plan.name} features`}
        className="flex flex-col gap-3 rounded-[8px] bg-linen p-3"
      >
        {plan.features.map((feature) => (
          <CheckListItem key={feature} iconClassName="text-success">
            {feature}
          </CheckListItem>
        ))}
      </ul>
      <Separator className="my-3 bg-stroke/60" />

      <DetailList
        rows={[
          { label: "Plan", value: plan.shortName },
          { label: "Amount", value: formatCurrency(payment.amount) },
        ]}
      />

      {payment.receiptUrl && (
        <a
          href={payment.receiptUrl}
          className={cn(
            buttonVariants({ variant: "outline-primary" }),
            "mt-3 h-11 rounded-full text-base font-normal"
          )}
        >
          <Download aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
          Download receipt
        </a>
      )}
    </DashboardCard>
  )
}
