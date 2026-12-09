import { ArrowUp } from "lucide-react"
import Image, { type StaticImageData } from "next/image"

import type { DashboardStat } from "../types"
import { DashboardCard } from "./dashboard-card"

const isImage = (icon: DashboardStat["icon"]): icon is StaticImageData => "src" in icon

function StatIcon({ icon: Icon }: Pick<DashboardStat, "icon">) {
  if (isImage(Icon)) return <Image src={Icon} alt="" width={18} height={18} />
  return <Icon aria-hidden="true" strokeWidth={1.5} className="size-4.5 text-primary" />
}

export function StatCard({ icon, label, value, hint, trend }: DashboardStat) {
  return (
    <DashboardCard className="h-full rounded-[8px] [--card-spacing:--spacing(4)] @xl:[--card-spacing:--spacing(5)]">
      <div className="flex flex-col items-start gap-3 px-(--card-spacing) @xl:flex-row @xl:gap-4">
        <span className="flex size-7.5 shrink-0 items-center justify-center rounded-[6px] bg-primary/7">
          <StatIcon icon={icon} />
        </span>
        <dl className="flex min-w-0 flex-col gap-0.75">
          <dt className="leading-5 font-medium text-ink-strong">{label}</dt>
          <dd className="flex flex-wrap items-end gap-x-1.5">
            <span className="font-heading text-2xl leading-[1.33] font-medium text-primary">
              {typeof value === "number" ? String(value).padStart(2, "0") : value}
            </span>
            {trend !== undefined && (
              <span className="mb-1 flex items-center gap-px text-xs text-success">
                <ArrowUp aria-hidden="true" className="size-3.5" />
                <span className="sr-only">up </span>
                {trend}%
              </span>
            )}
          </dd>
          {hint && <dd className="leading-4 text-muted-foreground">{hint}</dd>}
        </dl>
      </div>
    </DashboardCard>
  )
}
