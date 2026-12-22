"use client"

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { deleteReviewReply, getRatingSummary, getReceivedReviews, postReviewReply } from "../api"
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

function useReplyMutation<Variables>(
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

export const usePostReviewReply = () =>
  useReplyMutation(
    ({ id, reply }: { id: string; reply: string }) => postReviewReply(id, reply),
    "Your reply is posted.",
    "We couldn't post your reply. Please try again."
  )

export const useDeleteReviewReply = () =>
  useReplyMutation(
    deleteReviewReply,
    "Your response was deleted.",
    "We couldn't delete your response. Please try again."
  )
