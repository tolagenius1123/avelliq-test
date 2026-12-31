import { FileText } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatCompactCurrency } from "@/lib/currency"
import { formatMonthDayYear, toIsoDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import type { Transaction, TransactionStatus } from "../types"
import { CardHeading } from "./card-heading"

const STATUS_CLASS: Record<TransactionStatus, string> = {
  completed: "bg-mint text-primary",
  upcoming: "bg-warning/12 text-warning",
  cancelled: "bg-support/10 text-support",
  "paid-out": "bg-primary text-primary-foreground",
}

const STATUS_LABEL: Record<TransactionStatus, string> = {
  completed: "Completed",
  upcoming: "Upcoming",
  cancelled: "Late cancellation",
  "paid-out": "Paid out",
}

function TransactionStatusBadge({ status }: { status: TransactionStatus }) {
  return (
    <Badge className={cn("h-6 px-3 text-xs font-normal", STATUS_CLASS[status])}>
      {STATUS_LABEL[status]}
    </Badge>
  )
}

const formatAmount = (amount: number) => `+${formatCompactCurrency(amount)}`

export function TransactionsCard({ transactions }: { transactions: Transaction[] }) {
  return (
    <DashboardCard className="gap-4 rounded-[16px]">
      <CardHeading title="Recent Transactions" />

      {transactions.length === 0 && (
        <p className="px-(--card-spacing) text-sm leading-[1.4] text-muted-foreground">
          When a client pays for a booking, it will show up here.
        </p>
      )}

      <ul className="flex flex-col divide-y divide-stroke/50 px-(--card-spacing) @2xl/page:hidden">
        {transactions.map(({ id, date, description, amount, status }) => (
          <li key={id} className="flex items-center justify-between gap-3 py-3 text-sm">
            <div className="flex min-w-0 flex-col gap-1">
              <p className="truncate text-ink-strong">{description}</p>
              <time dateTime={toIsoDate(date)} className="text-muted-foreground">
                {formatMonthDayYear(date)}
              </time>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <p className="text-ink-strong">{formatAmount(amount)}</p>
              <TransactionStatusBadge status={status} />
            </div>
          </li>
        ))}
      </ul>

      <div
        className={cn("hidden px-(--card-spacing)", transactions.length > 0 && "@2xl/page:block")}
      >
        <Table>
          <TableHeader className="bg-background [&_tr]:border-0">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11 rounded-l-[8px] px-5 text-ink-strong">Date</TableHead>
              <TableHead className="text-ink-strong">Description</TableHead>
              <TableHead className="text-ink-strong">Amount</TableHead>
              <TableHead className="rounded-r-[8px] text-ink-strong">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map(({ id, date, description, amount, status }) => (
              <TableRow key={id} className="border-stroke/50 text-ink-body">
                <TableCell className="h-12 px-5">
                  <span className="flex items-center gap-2.5">
                    <FileText aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
                    <time dateTime={toIsoDate(date)}>{formatMonthDayYear(date)}</time>
                  </span>
                </TableCell>
                <TableCell>{description}</TableCell>
                <TableCell>{formatAmount(amount)}</TableCell>
                <TableCell>
                  <TransactionStatusBadge status={status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </DashboardCard>
  )
}
