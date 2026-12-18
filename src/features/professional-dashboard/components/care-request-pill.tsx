import { CareRequestStatePill } from "@/features/care-request/components/care-request-state-pill"
import type { ProfessionalCareRequest } from "@/features/care-request/types"

import { StatusPill } from "./status-pill"

/** An application outranks the request's own state while the request is still open. */
export function CareRequestPill({ request }: { request: ProfessionalCareRequest }) {
  return request.application && request.status === "open" ? (
    <StatusPill label="Applied" tone="neutral" />
  ) : (
    <CareRequestStatePill status={request.status} />
  )
}
