import type { RatingCounts, StarRatingValue } from "../types"

export const STAR_VALUES: StarRatingValue[] = [5, 4, 3, 2, 1]

const RECOMMEND_THRESHOLD = 4

export type ReviewFilter = "all" | `${StarRatingValue}`

export const REVIEW_FILTERS: { value: ReviewFilter; label: string }[] = [
  { value: "all", label: "All reviews" },
  ...STAR_VALUES.map((stars) => ({
    value: `${stars}` as const,
    label: `${stars} ${stars === 1 ? "star" : "stars"}`,
  })),
]

const roundTo = (value: number, places: number) => Number(value.toFixed(places))

export function summarizeRatings(counts: RatingCounts) {
  const total = STAR_VALUES.reduce((sum, stars) => sum + counts[stars], 0)
  const weighted = STAR_VALUES.reduce((sum, stars) => sum + stars * counts[stars], 0)
  const recommending = STAR_VALUES.filter((stars) => stars >= RECOMMEND_THRESHOLD).reduce(
    (sum, stars) => sum + counts[stars],
    0
  )
  const percentOf = (count: number) => (total === 0 ? 0 : Math.round((count / total) * 100))

  return {
    total,
    /** Null until the first review. */
    average: total === 0 ? null : roundTo(weighted / total, 1),
    recommendPercent: percentOf(recommending),
    breakdown: STAR_VALUES.map((stars) => ({ stars, percent: percentOf(counts[stars]) })),
  }
}

export type RatingSummary = ReturnType<typeof summarizeRatings>
