import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import type { CredentialStatus, ProfessionalAvailability, VerificationStatus } from "../types"

const BADGE_CLASS = "h-auto rounded-[20px] px-2.5 py-1 text-sm leading-[1.2] font-normal"

const VERIFIED_CLASS = "bg-mint text-success"
const WAITING_CLASS = "bg-warning/15 text-warning"
const PROBLEM_CLASS = "bg-error-soft text-error"

const VERIFICATION_STYLE: Record<VerificationStatus, { label: string; className: string }> = {
  verified: { label: "Verified", className: VERIFIED_CLASS },
  "pending-review": { label: "Pending review", className: WAITING_CLASS },
  "action-required": { label: "Action required", className: PROBLEM_CLASS },
}

const CREDENTIAL_STYLE: Record<CredentialStatus, { label: string; className: string }> = {
  verified: { label: "Verified", className: VERIFIED_CLASS },
  "awaiting-review": { label: "Awaiting review", className: WAITING_CLASS },
  rejected: { label: "Needs resubmission", className: PROBLEM_CLASS },
}

const AVAILABILITY_STYLE: Record<ProfessionalAvailability, { label: string; className: string }> = {
  available: { label: "Available", className: "text-primary" },
  "not-listed": { label: "Not listed", className: "text-muted-foreground" },
  suspended: { label: "Suspended", className: "text-error" },
}

export const availabilityLabel = (availability: ProfessionalAvailability) =>
  AVAILABILITY_STYLE[availability].label

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const { label, className } = VERIFICATION_STYLE[status]
  return <Badge className={cn(BADGE_CLASS, className)}>{label}</Badge>
}

export function CredentialStatusBadge({ status }: { status: CredentialStatus }) {
  const { label, className } = CREDENTIAL_STYLE[status]
  return <Badge className={cn(BADGE_CLASS, "px-3", className)}>{label}</Badge>
}

export function AvailabilityText({ availability }: { availability: ProfessionalAvailability }) {
  const { label, className } = AVAILABILITY_STYLE[availability]
  return <span className={cn("text-sm leading-[1.3]", className)}>{label}</span>
}
