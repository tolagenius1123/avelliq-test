import type { LucideIcon } from "lucide-react"

import { formatCurrency } from "@/lib/currency"

import { CentralTime } from "./central-time"

export function AmountRow({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-sm leading-[1.3] text-muted-foreground">{label}</dt>
      <dd className="text-base leading-[1.4] text-ink-strong tabular-nums">
        {formatCurrency(amount)}
      </dd>
    </div>
  )
}

export function ActivityRow({
  icon: Icon,
  label,
  at,
}: {
  icon: LucideIcon
  label: string
  at: Date
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/7 text-ink-strong">
        <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-base leading-[1.4] text-ink-strong">{label}</p>
        <CentralTime
          date={at}
          show="date-time"
          className="text-sm leading-[1.3] text-muted-foreground"
        />
      </div>
    </li>
  )
}
