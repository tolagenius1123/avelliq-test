import Link from "next/link"

import { Button, buttonVariants } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import { notifyComingSoon } from "@/lib/coming-soon"
import { cn } from "@/lib/utils"

import { QUICK_ACTIONS } from "../data/overview-options"
import type { QuickAction } from "../types"

const actionClass = (primary?: boolean) =>
  cn(
    buttonVariants({ variant: primary ? "default" : "outline" }),
    "h-15 w-full flex-col gap-1.75 rounded-[8px] text-xs font-normal whitespace-normal",
    !primary && "border-[0.5px] border-black/10 bg-linen text-ink-body hover:bg-background"
  )

function QuickActionTile({ label, icon: Icon, href, primary }: QuickAction) {
  const content = (
    <>
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
      {label}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={actionClass(primary)}>
        {content}
      </Link>
    )
  }
  return (
    <Button
      variant={primary ? "default" : "outline"}
      onClick={notifyComingSoon}
      className={actionClass(primary)}
    >
      {content}
    </Button>
  )
}

export function QuickActionsCard() {
  return (
    <DashboardCard className="h-fit gap-4">
      <CardHeading title="Quick Actions" />
      <ul className="grid grid-cols-2 gap-2.5 px-(--card-spacing)">
        {QUICK_ACTIONS.map((action) => (
          <li key={action.label}>
            <QuickActionTile {...action} />
          </li>
        ))}
      </ul>
    </DashboardCard>
  )
}
