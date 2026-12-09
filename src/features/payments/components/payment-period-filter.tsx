"use client"

import { FilterPills } from "@/components/filter-pills"

import { PAYMENT_PERIODS } from "../lib/payments"
import type { PaymentPeriod } from "../types"

interface PaymentPeriodFilterProps {
  value: PaymentPeriod
  onChange: (period: PaymentPeriod) => void
}

export function PaymentPeriodFilter({ value, onChange }: PaymentPeriodFilterProps) {
  return (
    <FilterPills
      label="Filter payments by period"
      options={PAYMENT_PERIODS}
      value={value}
      onChange={onChange}
      className="-mx-(--card-spacing) px-(--card-spacing)"
    />
  )
}
