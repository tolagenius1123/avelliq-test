import { formatCurrency } from "@/lib/currency"

import type { Job, JobStatus } from "../types"

/** Confirmed jobs move to in progress and then completed with the clock; unanswered requests lapse. */
export function resolveJobStatus({ status, start, end }: Job, now: Date): JobStatus {
  if (status === "cancelled") return status
  if (status === "confirmed" && start <= now && now < end) return "in-progress"
  if (end > now) return status
  return status === "pending" ? "cancelled" : "completed"
}

export const isUpcomingJob = ({ status }: Job) => status === "confirmed" || status === "pending"

/** The professional keeps the payment when a client cancels too late for a refund. */
export function describeJobAmount({
  amount,
  payment,
  status,
}: Pick<Job, "amount" | "payment" | "status">) {
  const total = formatCurrency(amount)

  if (status === "pending") return `${total} estimated`
  if (payment === "refunded") return `${total} refunded`
  if (status !== "cancelled") return `${total} paid`
  return payment === "paid" ? `${total} late cancellation` : "Not charged"
}
