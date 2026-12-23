import { getCategoryLabel } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { apiClient } from "@/lib/api/api-client"
import type { PageSlice } from "@/lib/pagination"

import { summarizeRatings, type ReviewFilter } from "./lib/ratings"
import { toReview, type ReviewResponse } from "./lib/to-review"
import type { PublicReview, RatingCounts, ReceivedReview } from "./types"

interface ReviewPageResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  pageCount: number
}

interface PublicReviewResponse extends ReviewResponse {
  author: string
}

interface ReceivedReviewResponse extends ReviewResponse {
  client: { id: string; fullName: string }
  bookingReference: string
  serviceCategory: CareCategorySlug
  serviceDetail: string
  report: ReceivedReview["report"]
}

const RECEIVED_PATH = "/v1/professional/reviews"

const replyPath = (id: string) => `${RECEIVED_PATH}/${id}/reply`

const toSlice = <Response, Item>(
  { items, page, pageSize, total, pageCount }: ReviewPageResponse<Response>,
  toItem: (item: Response) => Item
): PageSlice<Item> => ({
  items: items.map(toItem),
  firstIndex: (page - 1) * pageSize,
  total,
  page,
  pageCount,
})

const toPublicReview = (review: PublicReviewResponse): PublicReview => ({
  ...toReview(review),
  author: review.author,
})

const toReceivedReview = (review: ReceivedReviewResponse): ReceivedReview => ({
  ...toReview(review),
  client: { id: review.client.id, name: review.client.fullName },
  service: getCategoryLabel(review.serviceCategory),
  serviceDetail: review.serviceDetail,
  bookingReference: review.bookingReference,
  report: review.report,
})

export async function getProfessionalReviews(professionalId: string, page: number) {
  const { data } = await apiClient.get<ReviewPageResponse<PublicReviewResponse>>(
    `/v1/professionals/${professionalId}/reviews`,
    { params: { page } }
  )
  return toSlice(data, toPublicReview)
}

/** Reviews the signed-in professional has received. */
export async function getReceivedReviews(filter: ReviewFilter, page: number) {
  const { data } = await apiClient.get<ReviewPageResponse<ReceivedReviewResponse>>(RECEIVED_PATH, {
    params: { page, rating: filter === "all" ? undefined : filter },
  })
  return toSlice(data, toReceivedReview)
}

export async function getRatingSummary() {
  const { data } = await apiClient.get<{ counts: RatingCounts }>(`${RECEIVED_PATH}/summary`)
  return summarizeRatings(data.counts)
}

export async function postReviewReply(id: string, reply: string) {
  await apiClient.put(replyPath(id), { reply })
}

export async function deleteReviewReply(id: string) {
  await apiClient.delete(replyPath(id))
}

export async function reportReview(id: string, reason: string) {
  await apiClient.post(`${RECEIVED_PATH}/${id}/report`, { reason })
}
