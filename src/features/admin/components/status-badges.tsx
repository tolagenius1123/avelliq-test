import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import {
  BOOKING_STATUS_LABELS,
  CONTENT_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  REVIEW_STATUS_LABELS,
  SERVICE_STATUS_LABELS,
} from "../lib/filter-records"
import type {
  AdminBookingStatus,
  ContentStatus,
  PaymentStatus,
  ReviewStatus,
  ServiceStatus,
} from "../types"

const TONE_CLASS = {
  success: "bg-mint text-success",
  warning: "bg-warning/15 text-warning",
  error: "bg-error-soft text-error",
  info: "bg-info/10 text-info",
  muted: "bg-stroke/40 text-muted-foreground",
  neutral: "bg-background text-muted-foreground",
}

type Tone = keyof typeof TONE_CLASS

const BOOKING_TONES: Record<AdminBookingStatus, Tone> = {
  upcoming: "warning",
  "in-progress": "info",
  completed: "success",
  cancelled: "error",
}

const PAYMENT_TONES: Record<PaymentStatus, Tone> = {
  paid: "success",
  pending: "warning",
  refunded: "muted",
  failed: "error",
}

const REVIEW_TONES: Record<ReviewStatus, Tone> = {
  published: "success",
  flagged: "warning",
  hidden: "muted",
}

const SERVICE_TONES: Record<ServiceStatus, Tone> = { active: "success", inactive: "muted" }

const CONTENT_TONES: Record<ContentStatus, Tone> = {
  published: "success",
  scheduled: "info",
  draft: "neutral",
}

function ToneBadge({ tone, label }: { tone: Tone; label: string }) {
  return (
    <Badge
      className={cn(
        "h-auto rounded-[20px] px-2.5 py-1 text-sm leading-[1.2] font-normal",
        TONE_CLASS[tone]
      )}
    >
      {label}
    </Badge>
  )
}

export const BookingBadge = ({ status }: { status: AdminBookingStatus }) => (
  <ToneBadge tone={BOOKING_TONES[status]} label={BOOKING_STATUS_LABELS[status]} />
)

export const PaymentBadge = ({ status }: { status: PaymentStatus }) => (
  <ToneBadge tone={PAYMENT_TONES[status]} label={PAYMENT_STATUS_LABELS[status]} />
)

export const ReviewBadge = ({ status }: { status: ReviewStatus }) => (
  <ToneBadge tone={REVIEW_TONES[status]} label={REVIEW_STATUS_LABELS[status]} />
)

export const ServiceBadge = ({ status }: { status: ServiceStatus }) => (
  <ToneBadge tone={SERVICE_TONES[status]} label={SERVICE_STATUS_LABELS[status]} />
)

export const ContentBadge = ({ status }: { status: ContentStatus }) => (
  <ToneBadge tone={CONTENT_TONES[status]} label={CONTENT_STATUS_LABELS[status]} />
)
