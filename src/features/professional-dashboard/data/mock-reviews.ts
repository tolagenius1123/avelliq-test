import { addDays, startOfDay } from "@/lib/date"

import { summarizeRatings } from "../lib/reviews"
import type { Review, StarRatingValue } from "../types"
import { CLIENTS } from "./clients"

const RATING_COUNTS: Record<StarRatingValue, number> = {
  5: 98,
  4: 18,
  3: 4,
  2: 2,
  1: 2,
}

export const RATING_SUMMARY = summarizeRatings(RATING_COUNTS)

type ReviewTemplate = Omit<Review, "id" | "reviewedAt"> & { daysAgo: number }

const REVIEW_TEMPLATES: ReviewTemplate[] = [
  {
    client: CLIENTS.emilyChen,
    rating: 5,
    comment:
      "Wonderful with both kids. They had snacks ready, homework done and the house was tidier than when we left.",
    service: "Childcare",
    serviceDetail: "Babysitting",
    jobReference: "AV-261120",
    daysAgo: 1,
  },
  {
    client: CLIENTS.eneomaAdebayo,
    rating: 5,
    comment: "Punctual, warm and very organised. Jamie can't wait for the next visit.",
    service: "Childcare",
    serviceDetail: "After-school care",
    jobReference: "AV-261117",
    daysAgo: 4,
  },
  {
    client: CLIENTS.jamesCarter,
    rating: 4,
    comment: "Great deep clean. Ran a little over time but kept me updated throughout.",
    service: "Housekeeping",
    serviceDetail: "Deep cleaning",
    jobReference: "AV-261109",
    daysAgo: 12,
  },
  {
    client: CLIENTS.maryWilliams,
    rating: 5,
    comment: "Kitchen and bathrooms are spotless. Highly recommend.",
    service: "Housekeeping",
    serviceDetail: "Cleaning",
    jobReference: "AV-261106",
    daysAgo: 15,
  },
  {
    client: CLIENTS.graceOkafor,
    rating: 3,
    comment: "Kind and patient with my mother, though we had to reschedule once at short notice.",
    service: "Senior care",
    serviceDetail: "Care visit",
    jobReference: "AV-261030",
    daysAgo: 22,
  },
  {
    client: CLIENTS.emilyChen,
    rating: 5,
    comment: "Our go-to sitter. Calm, reliable and the children adore them.",
    service: "Childcare",
    serviceDetail: "Babysitting",
    jobReference: "AV-261018",
    daysAgo: 34,
  },
]

export function createMockReviews(now: Date): Review[] {
  const today = startOfDay(now)

  return REVIEW_TEMPLATES.map(({ daysAgo, ...details }, index) => ({
    ...details,
    id: `review-${index + 1}`,
    reviewedAt: addDays(today, -daysAgo),
  }))
}
