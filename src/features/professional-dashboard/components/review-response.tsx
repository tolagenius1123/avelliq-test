"use client"

import { Trash2 } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { formatDateTime } from "@/lib/date"

import { useDeleteReviewReply } from "@/features/reviews/hooks/use-received-reviews"
import type { ReviewReply } from "@/features/reviews/types"

interface ReviewResponseProps {
  reviewId: string
  reply: ReviewReply
}

export function ReviewResponse({ reviewId, reply }: ReviewResponseProps) {
  const { mutate, isPending } = useDeleteReviewReply()

  return (
    <section
      aria-label="Your response"
      className="flex flex-col gap-2 rounded-[12px] bg-background p-4 text-sm leading-[1.4]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium text-ink-strong">
          Your response{" "}
          <time
            dateTime={reply.postedAt.toISOString()}
            className="font-normal text-muted-foreground"
          >
            · {formatDateTime(reply.postedAt)}
          </time>
        </p>
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button variant="link" className="h-auto gap-1 p-0 text-sm font-normal text-error" />
            }
          >
            <Trash2 aria-hidden="true" strokeWidth={1.5} />
            Delete
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="text-xl text-primary">
                Delete your response?
              </AlertDialogTitle>
              <AlertDialogDescription>
                Clients will no longer see it. You can post a new reply afterwards.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="outline-primary" size="pill-sm" className="h-11">
                Keep response
              </AlertDialogCancel>
              <AlertDialogAction
                size="pill-sm"
                className="h-11 bg-support hover:bg-support/90"
                disabled={isPending}
                onClick={() => mutate(reviewId)}
              >
                Delete response
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <p className="whitespace-pre-line text-ink-body">{reply.text}</p>
    </section>
  )
}
