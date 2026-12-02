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

export const describeJobAmount = ({ amount, status }: Pick<Job, "amount" | "status">) =>
  `${formatCurrency(amount)} ${status === "pending" ? "estimated" : "paid"}`
