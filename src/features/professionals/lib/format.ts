import { getCategoryLabel } from "../data/categories"
import type { Professional } from "../types"

export const formatRating = (rating: number) => rating.toFixed(1)

export const formatReviewCount = (count: number) => `${count} ${count === 1 ? "review" : "reviews"}`

export const formatReviewSummary = ({
  rating,
  reviewCount,
}: Pick<Professional, "rating" | "reviewCount">) =>
  rating === null
    ? "No reviews yet"
    : `${formatRating(rating)} / 5 · ${formatReviewCount(reviewCount)}`

export const formatDistance = (miles: number) => `${miles.toFixed(1)} mi`

export const formatLocation = (
  { area, distanceMiles }: Pick<Professional, "area" | "distanceMiles">,
  distanceSuffix = ""
) => (distanceMiles === null ? area : `${area} · ${formatDistance(distanceMiles)}${distanceSuffix}`)

export const formatExperience = (years: number) => `${years} ${years === 1 ? "year" : "years"}`

const withArticle = (noun: string) => `${/^[aeiou]/i.test(noun) ? "an" : "a"} ${noun}`

export function describeProfessional({ role, area, experienceYears, category }: Professional) {
  const experience = formatExperience(experienceYears)
  const field = getCategoryLabel(category).toLowerCase()
  return `I'm ${withArticle(role.toLowerCase())} based in ${area}, with ${experience} of experience in ${field}. Get to know my approach and discuss your needs before arranging care.`
}
