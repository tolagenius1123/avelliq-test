"use client"

import { Flag, MessageSquare, Reply, ShieldCheck } from "lucide-react"

import { StarRating } from "@/components/shared/star-rating"
import { Button } from "@/components/ui/button"

import { useModerateReview } from "../hooks/use-admin-queries"
import { SERVICE_LABELS } from "../lib/filter-professionals"
import type { AdminReview, ReviewStatus } from "../types"
import {
  AdminDetailsSheet,
  SHEET_ACTION_CLASS,
  SheetDetail,
  SheetSectionTitle,
} from "./admin-details-sheet"
import { ActivityRow } from "./sheet-rows"
import { ReviewBadge } from "./status-badges"

const STATUS_SUMMARY: Record<ReviewStatus, string> = {
  published: "Shown on the professional's profile and counted in their rating.",
  flagged: "Reported by the professional. It stays public until you decide.",
  hidden: "Not shown on the professional's profile or counted in their rating.",
}

const LONG_TEXT_CLASS =
  "text-base leading-[1.4] wrap-break-word whitespace-pre-line text-ink-strong"

function ReviewDetails({ review }: { review: AdminReview }) {
  const { status, rating, comment, reply, report, moderatedAt, createdAt } = review

  return (
    <div className="flex flex-col gap-7 px-5 py-6 sm:px-7">
      <section className="flex flex-col gap-3.5 rounded-[10px] bg-background p-5">
        <div className="flex items-center justify-between gap-3">
          <StarRating rating={rating} />
          <ReviewBadge status={status} />
        </div>
        <p className={LONG_TEXT_CLASS}>{comment || "No written comment"}</p>
        <p className="text-sm leading-[1.3] text-muted-foreground">{STATUS_SUMMARY[status]}</p>
      </section>

      {report && (
        <section className="flex flex-col gap-3">
          <SheetSectionTitle>Reason for the report</SheetSectionTitle>
          <p className={LONG_TEXT_CLASS}>{report.reason}</p>
        </section>
      )}

      {reply && (
        <section className="flex flex-col gap-3">
          <SheetSectionTitle>Professional&apos;s public reply</SheetSectionTitle>
          <p className={LONG_TEXT_CLASS}>{reply.text}</p>
        </section>
      )}

      <section className="flex flex-col gap-4">
        <SheetSectionTitle>Review information</SheetSectionTitle>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SheetDetail label="Client">{review.client}</SheetDetail>
          <SheetDetail label="Professional">{review.professional}</SheetDetail>
          <SheetDetail label="Service">{SERVICE_LABELS[review.service]}</SheetDetail>
          <SheetDetail label="Booking ID">#{review.bookingId}</SheetDetail>
        </dl>
      </section>

      <section className="flex flex-col gap-3.5">
        <SheetSectionTitle>Review activity</SheetSectionTitle>
        <ol className="flex flex-col gap-3.5">
          {moderatedAt && (
            <ActivityRow icon={ShieldCheck} label="Last admin decision" at={moderatedAt} />
          )}
          {report && (
            <ActivityRow icon={Flag} label="Reported by the professional" at={report.at} />
          )}
          {reply && <ActivityRow icon={Reply} label="Professional replied" at={reply.postedAt} />}
          <ActivityRow icon={MessageSquare} label="Review submitted" at={createdAt} />
        </ol>
      </section>
    </div>
  )
}

interface ReviewDetailsSheetProps {
  review: AdminReview | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ReviewDetailsSheet({ review, open, onOpenChange }: ReviewDetailsSheetProps) {
  const { mutate, isPending } = useModerateReview()

  const decide = (status: "published" | "hidden") => {
    if (review) mutate({ review, status }, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <AdminDetailsSheet
      title="Review details"
      subtitle={review ? `Booking #${review.bookingId}` : undefined}
      description="The review, any report about it and its history"
      open={open && review !== null}
      onOpenChange={onOpenChange}
      actions={
        <>
          {review?.status !== "hidden" && (
            <Button
              variant="outline-primary"
              size="pill"
              disabled={isPending}
              onClick={() => decide("hidden")}
              className={SHEET_ACTION_CLASS}
            >
              Hide review
            </Button>
          )}
          {review?.status !== "published" && (
            <Button
              size="pill"
              disabled={isPending}
              onClick={() => decide("published")}
              className={SHEET_ACTION_CLASS}
            >
              {review?.status === "hidden" ? "Restore review" : "Keep review"}
            </Button>
          )}
        </>
      }
    >
      {review && <ReviewDetails review={review} />}
    </AdminDetailsSheet>
  )
}
