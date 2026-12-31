import type { StatusTone } from "@/features/professional-dashboard/components/status-pill"
import { formatCompactCurrency } from "@/lib/currency"

import type { AdminActivity } from "../types"
import { SERVICE_LABELS } from "./filter-professionals"

interface ActivityText {
  message: string
  /** Bold end of the message, such as an amount. */
  highlight?: string
  status: string
  tone: StatusTone
}

type StatusPill = Pick<ActivityText, "status" | "tone">

type StatusOf<K extends AdminActivity["kind"]> = Extract<AdminActivity, { kind: K }>["status"]

const BOOKING_STATUS: Record<StatusOf<"booking">, StatusPill> = {
  upcoming: { status: "Upcoming", tone: "positive" },
  "in-progress": { status: "In progress", tone: "positive" },
  completed: { status: "Completed", tone: "positive" },
  cancelled: { status: "Cancelled", tone: "negative" },
}

const PAYMENT_STATUS: Record<StatusOf<"payment">, StatusPill> = {
  paid: { status: "Received", tone: "positive" },
  refunded: { status: "Refunded", tone: "muted" },
}

const REGISTRATION_STATUS: Record<StatusOf<"registration">, StatusPill> = {
  active: { status: "Verified", tone: "positive" },
  pending: { status: "Unverified", tone: "muted" },
  suspended: { status: "Suspended", tone: "negative" },
}

const APPLICATION_STATUS: Record<StatusOf<"application">, StatusPill> = {
  verified: { status: "Approved", tone: "positive" },
  "pending-review": { status: "In review", tone: "muted" },
  "action-required": { status: "Not approved", tone: "negative" },
}

const REVIEW_STATUS: Record<StatusOf<"review">, StatusPill> = {
  published: { status: "Published", tone: "positive" },
  flagged: { status: "Flagged", tone: "negative" },
  hidden: { status: "Hidden", tone: "muted" },
}

export function describeActivity(activity: AdminActivity): ActivityText {
  switch (activity.kind) {
    case "booking":
      return {
        message: `New ${SERVICE_LABELS[activity.service].toLowerCase()} booking by ${activity.name}`,
        ...BOOKING_STATUS[activity.status],
      }
    case "payment":
      return {
        message: `Payment from ${activity.name}:`,
        highlight: formatCompactCurrency(activity.amount),
        ...PAYMENT_STATUS[activity.status],
      }
    case "registration":
      return {
        message: `New user registered: ${activity.name}`,
        ...REGISTRATION_STATUS[activity.status],
      }
    case "application":
      return {
        message: `New professional application: ${activity.name}`,
        ...APPLICATION_STATUS[activity.status],
      }
    case "review":
      return {
        message: `New review: ${activity.rating} ${activity.rating === 1 ? "star" : "stars"} from ${activity.name}`,
        ...REVIEW_STATUS[activity.status],
      }
  }
}
