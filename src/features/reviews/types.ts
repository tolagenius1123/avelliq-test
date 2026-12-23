export type StarRatingValue = 1 | 2 | 3 | 4 | 5

export interface ReviewReply {
  text: string
  postedAt: Date
}

export interface Review {
  id: string
  rating: StarRatingValue
  /** May be empty: only the rating is required. */
  comment: string
  createdAt: Date
  /** The professional's public reply. */
  reply: ReviewReply | null
}

/** A review on a professional's public profile. */
export interface PublicReview extends Review {
  /** First name and last initial. */
  author: string
}

/** A review as the professional who received it sees it. */
export interface ReceivedReview extends Review {
  client: { id: string; name: string }
  service: string
  serviceDetail: string
  bookingReference: string
  /** The professional's own report: open until an admin decides, then closed. */
  report: "open" | "closed" | null
}

export type RatingCounts = Record<StarRatingValue, number>
