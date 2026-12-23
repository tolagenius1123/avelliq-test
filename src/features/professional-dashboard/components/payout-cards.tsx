import { Headset, Landmark } from "lucide-react"

import { ComingSoonButton } from "@/components/shared/coming-soon-button"
import { siteConfig } from "@/config/site"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"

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
        <h2 className="font-heading text-xl leading-[1.2] text-primary">Payouts</h2>
        <p className="text-base leading-[1.4] text-muted-foreground">
          Choose where you receive your money
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-[8px] bg-leaf text-primary">
          <Landmark aria-hidden="true" strokeWidth={1.5} className="size-6" />
        </span>
        <dl className="flex flex-col gap-1 text-sm">
          <dt className="text-ink-strong">Bank Account</dt>
          <dd className="text-ink-body">Not added yet</dd>
        </dl>
      </div>
      <ComingSoonButton variant="outline-primary" size="pill" className="font-normal">
        Add Bank Account
      </ComingSoonButton>
    </DashboardCard>
  )
}
