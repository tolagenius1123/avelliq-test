import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { cn } from "@/lib/utils"

interface SettingsPanelProps {
  title: string
  description: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function SettingsPanel({
  title,
  description,
  action,
  children,
  className,
}: SettingsPanelProps) {
  return (
    <DashboardCard className={cn("gap-5", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4 px-(--card-spacing)">
        <div className="flex max-w-130 flex-col gap-1.5 text-black">
          <h2 className="font-heading text-xl leading-[1.2] font-medium">{title}</h2>
          <p className="text-base leading-[1.4]">{description}</p>
        </div>
        {action}
      </div>
      <div className="px-(--card-spacing)">{children}</div>
    </DashboardCard>
  )
}

interface SettingsRowProps {
  icon: LucideIcon
  title: string
  description?: string
  /** Lets a control such as a switch name itself after the row title. */
  titleId?: string
  children: ReactNode
}

export function SettingsRow({
  icon: Icon,
  title,
  description,
  titleId,
  children,
}: SettingsRowProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[8px] border-[0.3px] border-black/12 bg-white px-3 py-3.5 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
      <div className="flex min-w-0 items-start gap-2 min-[480px]:items-center">
        <span className="flex size-9.25 shrink-0 items-center justify-center rounded-[7px] bg-[#f7f7f7]">
          <Icon aria-hidden="true" strokeWidth={1.5} className="size-5.5 text-ink-strong" />
        </span>
        <div className="flex min-w-0 flex-col gap-1.5 self-center">
          <p id={titleId} className="text-base leading-[1.2] font-medium text-ink-strong">
            {title}
          </p>
          {description && (
            <p className="text-sm leading-[1.3] text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 justify-end">{children}</div>
    </div>
  )
}
