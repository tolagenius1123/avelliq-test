"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { PAYMENT_PERIODS } from "../lib/payments"
import type { PaymentPeriod } from "../types"

interface PaymentPeriodFilterProps {
  value: PaymentPeriod
  onChange: (period: PaymentPeriod) => void
}

export function PaymentPeriodFilter({ value, onChange }: PaymentPeriodFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter payments by period"
      className="no-scrollbar -mx-(--card-spacing) flex gap-2 overflow-x-auto px-(--card-spacing)"
    >
      {PAYMENT_PERIODS.map((period) => {
        const isActive = period.value === value

        return (
          <Button
            key={period.value}
            variant={isActive ? "default" : "outline-primary"}
            aria-pressed={isActive}
            onClick={() => onChange(period.value)}
            className={cn(
              "h-8 shrink-0 rounded-full px-3.5 text-xs font-normal",
              !isActive && "border-stroke text-ink-body"
            )}
          >
            {period.label}
          </Button>
        )
      })}
    </div>
  )
}
