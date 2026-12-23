"use client"

import { ArrowRight, CalendarClock, CircleCheck, Lock, Repeat, Wallet } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { BillingPageButton } from "@/features/professional-dashboard/components/billing-page-button"
import { JobsLoadError } from "@/features/professional-dashboard/components/jobs-load-error"
import { useMembership } from "@/features/professional-dashboard/hooks/use-membership"
import {
  describeCard,
  describeSubscription,
  getCardBrand,
} from "@/features/professional-dashboard/lib/membership"
import type { PaymentCard, Subscription } from "@/features/professional-dashboard/types"
import { cn } from "@/lib/utils"

import type { SettingsSectionCopy } from "../types"
import { SettingsPanel } from "./settings-parts"

const OUTLINE_PILL_CLASS = "h-9 rounded-full px-6 text-sm font-normal"

function CurrentPaymentMethod({ card }: { card: PaymentCard }) {
  return (
    <section className="flex flex-col gap-4 rounded-[10px] border-[0.5px] border-black/10 p-3.5">
      <h3 className="text-lg leading-6 font-medium text-black">Current payment method</h3>
      <div className="flex flex-col gap-5 @3xl/page:flex-row @3xl/page:items-center @3xl/page:justify-between">
        <div className="flex w-full max-w-56.25 items-start justify-between rounded-[12px] bg-linear-to-b from-[#647452] from-55% to-primary p-3 text-white">
          <div className="flex flex-col gap-6">
            <p className="text-2xl font-bold tracking-wide italic">
              {getCardBrand(card).toUpperCase()}
            </p>
            <p aria-label={`Card ending in ${card.last4}`}>•••• {card.last4}</p>
          </div>
          <span className="rounded-full bg-[#65d499] px-3 py-1 text-xs text-ink">Default</span>
        </div>

        <div className="flex flex-col gap-5 @xl/page:flex-row @xl/page:items-center @xl/page:gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.25">
              <p className="text-base text-black">{describeCard(card)}</p>
              <p className="text-sm text-muted-foreground">Expires {card.expiry}</p>
            </div>
            <BillingPageButton className={cn(OUTLINE_PILL_CLASS, "w-fit")}>
              Change card
            </BillingPageButton>
          </div>
          <Separator orientation="vertical" className="hidden h-25 bg-stroke @xl/page:block" />
          <div className="flex max-w-60 items-start gap-3">
            <span className="flex size-7.5 shrink-0 items-center justify-center rounded-[6px] bg-[#f5f4f4]">
              <Lock aria-hidden="true" strokeWidth={1.5} className="size-4.5 text-ink-strong" />
            </span>
            <div className="flex flex-col text-black">
              <p className="text-base leading-6 font-medium">Secure payments</p>
              <p className="text-xs leading-[19px]">
                Your transactions are protected with industry-standard encryption.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BillingDetails({ subscription }: { subscription: Subscription }) {
  const isActive = subscription.status === "active"
  const { statusLabel, dateLabel, date } = describeSubscription(subscription)
  const rows = [
    {
      icon: Repeat,
      label: "Billing frequency",
      value: "Monthly",
    },
    {
      icon: CalendarClock,
      label: dateLabel,
      value: date,
    },
  ]

  return (
    <DashboardCard className="gap-5">
      <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
        <h3 className="font-heading text-xl leading-[1.2] font-medium text-black">
          Billing details
        </h3>
        <Link
          href={ROUTES.professionalMembership}
          className={cn(
            buttonVariants({ variant: "link" }),
            "h-auto gap-0.5 p-0 text-sm leading-4 font-medium underline"
          )}
        >
          Change plan
          <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3" />
        </Link>
      </div>
      <dl className="flex flex-col gap-5.75 px-(--card-spacing) text-sm leading-4 font-medium text-ink-body">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-3">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-6" />
              {label}
            </dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-3">
            <CircleCheck aria-hidden="true" strokeWidth={1.5} className="size-6" />
            Subscription status
          </dt>
          <dd className="flex items-center gap-1 rounded-full bg-mint px-2 py-1 text-xs font-normal">
            <CircleCheck
              aria-hidden="true"
              className={cn("size-2.5", isActive ? "fill-success text-white" : "text-error")}
            />
            {statusLabel}
          </dd>
        </div>
      </dl>
    </DashboardCard>
  )
}

function AddPaymentMethodCard() {
  return (
    <DashboardCard className="gap-5">
      <h3 className="px-(--card-spacing) font-heading text-xl leading-[1.2] font-medium text-black">
        Payment methods
      </h3>
      <div className="flex flex-col items-center gap-4 px-(--card-spacing) text-center">
        <Wallet aria-hidden="true" strokeWidth={1.5} className="size-6.5 text-ink-strong" />
        <p className="max-w-57 text-xs leading-[19px] text-black">
          Add a new card, wallet or other payment method.
        </p>
        <BillingPageButton className={cn(OUTLINE_PILL_CLASS, "h-8 text-xs")}>
          + Add payment method
        </BillingPageButton>
      </div>
    </DashboardCard>
  )
}

export function PaymentSettings({ section }: { section: SettingsSectionCopy }) {
  const { data: membership, isError, refetch } = useMembership()

  if (isError) return <JobsLoadError subject="billing details" onRetry={() => refetch()} />
  if (!membership) return <Skeleton className="h-120 rounded-[12px] bg-white" />

  const { subscription } = membership

  if (!subscription) {
    return (
      <SettingsPanel title={section.title} description={section.description}>
        <div className="flex flex-col items-start gap-4 text-sm">
          <p>You&apos;re on the Free plan, so there&apos;s nothing to pay.</p>
          <Link
            href={ROUTES.professionalMembership}
            className={cn(buttonVariants({ variant: "outline-primary" }), OUTLINE_PILL_CLASS)}
          >
            See membership plans
          </Link>
        </div>
      </SettingsPanel>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <SettingsPanel title={section.title} description={section.description}>
        {subscription.paymentMethod ? (
          <CurrentPaymentMethod card={subscription.paymentMethod} />
        ) : (
          <p className="text-sm">No card is saved for your membership.</p>
        )}
      </SettingsPanel>
      <div className="grid grid-cols-1 gap-5 @3xl/page:grid-cols-2">
        <BillingDetails subscription={subscription} />
        <AddPaymentMethodCard />
      </div>
    </div>
  )
}
