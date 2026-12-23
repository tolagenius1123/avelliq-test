import { FileText } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatCurrency } from "@/lib/currency"
import { formatMonthDayYear, toIsoDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import { getMembershipPlan } from "../data/membership-plans"
import { receiptHref } from "../lib/routes"
import type { MembershipPayment } from "../types"
import { CardHeading } from "./card-heading"
import { StatusPill } from "./status-pill"

interface PaymentRowProps {
  payment: MembershipPayment
  isSelected: boolean
}

function PaymentRow({ payment, isSelected }: PaymentRowProps) {
  const { id, paidAt, planId, amount } = payment
  const planName = `${getMembershipPlan(planId).shortName} Membership`

  return (
    <article
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-[8px] bg-linen px-3 py-3 text-sm leading-[1.3] text-ink-body @2xl/page:grid-cols-[150px_minmax(0,1fr)_80px_80px_auto]",
        isSelected && "ring-1 ring-primary"
      )}
    >
      <p className="flex items-center gap-2.5 text-ink-strong">
        <FileText aria-hidden="true" strokeWidth={1.5} className="size-4.5 shrink-0" />
        <time dateTime={toIsoDate(paidAt)}>{formatMonthDayYear(paidAt)}</time>
      </p>
      <p className="justify-self-end @2xl/page:justify-self-start">{planName}</p>
      <p className="text-ink-strong">{formatCurrency(amount)}</p>
      <StatusPill
        label="Paid"
        tone="positive"
        className="h-6 justify-self-end text-xs @2xl/page:justify-self-start"
      />
      <Link
        href={receiptHref(id)}
        aria-current={isSelected ? "true" : undefined}
        aria-label={`View receipt ${id} from ${formatMonthDayYear(paidAt)}`}
        className={cn(
          buttonVariants({ variant: "outline-primary" }),
          "col-span-2 h-9 rounded-full px-4 text-xs font-normal @2xl/page:col-span-1 @2xl/page:h-7"
        )}
      >
        View receipt
      </Link>
    </article>
  )
}

interface MembershipPaymentsCardProps {
  payments: MembershipPayment[]
  selectedId?: string
  action?: ReactNode
  className?: string
}

export function MembershipPaymentsCard({
  payments,
  selectedId,
  action,
  className,
}: MembershipPaymentsCardProps) {
  return (
    <DashboardCard className={cn("gap-4 rounded-[16px]", className)}>
      <CardHeading title="Recent Payments" action={action} />
      <div className="px-(--card-spacing)">
        {payments.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">No payments yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {payments.map((payment) => (
              <li key={payment.id}>
                <PaymentRow payment={payment} isSelected={payment.id === selectedId} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardCard>
  )
}
