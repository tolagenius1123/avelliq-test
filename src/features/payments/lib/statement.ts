import { toIsoDate } from "@/lib/date"

import type { Payment } from "../types"

const COLUMNS = [
  "Date",
  "Reference",
  "Service",
  "Professional",
  "Amount (USD)",
  "Payment method",
  "Status",
]

const toCsvCell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`

export function toStatementCsv(payments: Payment[]) {
  const rows = payments.map(
    ({ paidAt, refundedAt, id, service, serviceDetail, professional, amount, method }) => [
      paidAt.toISOString(),
      id,
      `${service} (${serviceDetail})`,
      professional.name,
      amount.toFixed(2),
      method,
      refundedAt ? "Refunded" : "Paid",
    ]
  )

  return [COLUMNS, ...rows].map((row) => row.map(toCsvCell).join(",")).join("\r\n")
}

export function downloadStatement(payments: Payment[], now: Date) {
  const url = URL.createObjectURL(new Blob([toStatementCsv(payments)], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = `avelliq-statement-${toIsoDate(now)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
