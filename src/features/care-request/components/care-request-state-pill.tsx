import {
  StatusPill,
  type StatusTone,
} from "@/features/professional-dashboard/components/status-pill"

import type { CareRequestState } from "../types"

const STATE: Record<CareRequestState, { label: string; tone: StatusTone }> = {
  open: { label: "Open", tone: "positive" },
  closed: { label: "Closed", tone: "muted" },
  expired: { label: "Expired", tone: "muted" },
}

export function CareRequestStatePill({ status }: { status: CareRequestState }) {
  return <StatusPill {...STATE[status]} />
}
