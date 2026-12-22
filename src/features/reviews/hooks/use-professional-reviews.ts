"use client"

import { useInfiniteQuery } from "@tanstack/react-query"

import { getProfessionalReviews } from "../api"
import { reviewKeys } from "./review-keys"

export function useProfessionalReviews(professionalId: string) {
  return useInfiniteQuery({
    queryKey: reviewKeys.professional(professionalId),
    queryFn: ({ pageParam }) => getProfessionalReviews(professionalId, pageParam),
    initialPageParam: 1,
    getNextPageParam: ({ page, pageCount }) => (page < pageCount ? page + 1 : undefined),
    select: ({ pages }) => pages.flatMap(({ items }) => items),
  })
}
