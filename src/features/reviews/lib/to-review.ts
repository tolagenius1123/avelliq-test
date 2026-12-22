import type { Review } from "../types"

export interface ReviewResponse extends Omit<Review, "createdAt" | "reply"> {
  createdAt: string
  reply: { text: string; postedAt: string } | null
}

export const toReview = ({ id, rating, comment, createdAt, reply }: ReviewResponse): Review => ({
  id,
  rating,
  comment,
  createdAt: new Date(createdAt),
  reply: reply && { text: reply.text, postedAt: new Date(reply.postedAt) },
})
