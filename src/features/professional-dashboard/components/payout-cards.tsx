import { CalendarDays, Headset, Landmark } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { notifyComingSoon } from "@/lib/coming-soon"
import { formatCompactCurrency } from "@/lib/currency"
import { formatMonthDayYear } from "@/lib/date"

import { PROFESSIONAL_PROFILE } from "../data/mock-dashboard"

interface NextPayoutCardProps {
  amount: number
  scheduledFor: Date
}

export function NextPayoutCard({ amount, scheduledFor }: NextPayoutCardProps) {
  return (
    <section
      aria-labelledby="next-payout-title"
      className="flex flex-col gap-5 rounded-[16px] bg-primary p-5 text-primary-foreground"
    >
      <div className="flex flex-col gap-3">
        <h2 id="next-payout-title" className="font-heading text-xl leading-[1.2]">
          Next Payment
        </h2>
        <p className="font-heading text-5xl leading-none">{formatCompactCurrency(amount)}</p>
      </div>
      <p className="flex items-center gap-3 text-base leading-[1.3]">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-[6px] bg-white/90 text-primary">
          <CalendarDays aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
        Scheduled for {formatMonthDayYear(scheduledFor)}
      </p>
      <Button variant="white" size="pill" className="font-normal" onClick={notifyComingSoon}>
        View Pay-out Details
      </Button>
    </section>
  )
}

export function PayoutHelpCard() {
  return (
    <DashboardCard className="flex-row items-center gap-4 rounded-[16px] px-5 py-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-[8px] bg-support/10 text-support">
        <Headset aria-hidden="true" strokeWidth={1.5} className="size-6" />
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-xl leading-[1.2] text-ink-strong">Need help?</h2>
        <a
          href={siteConfig.contact.phoneHref}
          className="text-base text-support underline-offset-4 hover:underline"
        >
          Call us
        </a>
      </div>
    </DashboardCard>
  )
}

export function PayoutMethodCard() {
  return (
    <DashboardCard className="gap-5 rounded-[16px] px-5 py-5">
      <div className="flex flex-col gap-2">
        <h2 className="font-heading text-xl leading-[1.2] text-primary">Earning</h2>
        <p className="text-base leading-[1.4] text-muted-foreground">
          Manage how you receive your money
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-[8px] bg-leaf text-primary">
          <Landmark aria-hidden="true" strokeWidth={1.5} className="size-6" />
        </span>
        <dl className="flex flex-col gap-1 text-sm">
          <dt className="text-ink-strong">Bank Account</dt>
          <dd className="text-ink-body">{PROFESSIONAL_PROFILE.payoutAccount}</dd>
        </dl>
      </div>
      <Button
        variant="outline-primary"
        size="pill"
        className="font-normal"
        onClick={notifyComingSoon}
      >
        Update Pay-out Settings
      </Button>
    </DashboardCard>
  )
}
