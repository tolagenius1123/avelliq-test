import type { ReviewFilter } from "../lib/ratings"

export const reviewKeys = {
  all: ["reviews"] as const,
  professional: (id: string) => ["reviews", "professional", id] as const,
  received: ["reviews", "received"] as const,
  receivedPage: (filter: ReviewFilter, page: number) =>
    ["reviews", "received", filter, page] as const,
  summary: ["reviews", "summary"] as const,
}
