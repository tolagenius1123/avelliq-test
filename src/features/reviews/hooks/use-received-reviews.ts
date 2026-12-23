"use client"

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import {
  deleteReviewReply,
  getRatingSummary,
  getReceivedReviews,
  postReviewReply,
  reportReview,
} from "../api"
import type { ReviewFilter } from "../lib/ratings"
import { reviewKeys } from "./review-keys"

export function useReceivedReviews(filter: ReviewFilter, page: number) {
  return useQuery({
    queryKey: reviewKeys.receivedPage(filter, page),
    queryFn: () => getReceivedReviews(filter, page),
    placeholderData: keepPreviousData,
  })
}

/** The signed-in professional's own rating. */
export const useRatingSummary = () =>
  useQuery({ queryKey: reviewKeys.summary, queryFn: getRatingSummary })

function useReviewMutation<Variables>(
  mutationFn: (variables: Variables) => Promise<void>,
  successMessage: string,
  errorMessage: string
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => toast.success(successMessage),
    onError: (error) => toast.error(getApiErrorMessage(error, errorMessage)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: reviewKeys.all }),
  })
}

interface ReviewText {
  id: string
  text: string
}

export const usePostReviewReply = () =>
  useReviewMutation(
    ({ id, text }: ReviewText) => postReviewReply(id, text),
    "Your reply is posted.",
    "We couldn't post your reply. Please try again."
  )

export const useDeleteReviewReply = () =>
  useReviewMutation(
    deleteReviewReply,
    "Your response was deleted.",
    "We couldn't delete your response. Please try again."
  )

export const useReportReview = () =>
  useReviewMutation(
    ({ id, text }: ReviewText) => reportReview(id, text),
    "Your report is sent. We'll check this review.",
    "We couldn't send your report. Please try again."
  )
