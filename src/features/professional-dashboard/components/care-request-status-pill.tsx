import type { CareRequestStatus } from "../types"
import { StatusPill, type StatusTone } from "./status-pill"

const STATUS: Record<CareRequestStatus, { label: string; tone: StatusTone }> = {
  pending: { label: "Pending", tone: "neutral" },
  accepted: { label: "Accepted", tone: "positive" },
  declined: { label: "Declined", tone: "negative" },
  expired: { label: "Expired", tone: "muted" },
}

export function CareRequestStatusPill({ status }: { status: CareRequestStatus }) {
  return <StatusPill {...STATUS[status]} />
}
