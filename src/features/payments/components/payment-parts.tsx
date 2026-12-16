import { CreditCard } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { formatHours } from "@/lib/date"

import { maskCardLabel } from "../lib/payments"
import type { Payment } from "../types"

export const describeService = ({
  hours,
  serviceDetail,
}: Pick<Payment, "hours" | "serviceDetail">) => `${formatHours(hours)} · ${serviceDetail}`

export function PaymentStatusBadge({ refundedAt }: Pick<Payment, "refundedAt">) {
  if (refundedAt) {
    return (
      <Badge className="h-6 border-[0.3px] border-black/5 bg-background px-2 text-sm font-normal text-muted-foreground">
        Refunded
      </Badge>
    )
  }

  return (
    <Badge className="h-6 gap-1 border-[0.3px] border-black/5 bg-mint px-2 text-sm font-normal text-success">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
      Paid
    </Badge>
  )
}

export function PaymentMethod({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-1.25 whitespace-nowrap text-ink-strong">
      <span className="flex items-center rounded-[4px] border-[0.3px] border-black/10 bg-white px-1.5 py-0.5">
        <CreditCard aria-hidden="true" strokeWidth={1.5} className="size-4 text-primary" />
      </span>
      <span aria-label={label}>{maskCardLabel(label)}</span>
    </span>
  )
}
