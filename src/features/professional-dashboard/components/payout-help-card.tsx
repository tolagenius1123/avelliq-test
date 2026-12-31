import { Headset } from "lucide-react"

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
