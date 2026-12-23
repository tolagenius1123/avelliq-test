"use client"

import type { UseQueryResult } from "@tanstack/react-query"
import { CloudOff } from "lucide-react"

import { EmptyResults } from "@/components/shared/empty-results"
import { ListFooter } from "@/components/shared/list-footer"
import { Skeleton } from "@/components/ui/skeleton"
import { ProfessionalCard } from "@/features/professionals/components/professional-card"
import type { PageSlice } from "@/lib/pagination"
import { cn } from "@/lib/utils"

import { PAGE_SIZE } from "../data/options"
import type { ListedProfessional } from "../types"

const GRID_CLASS = "grid grid-cols-1 gap-4 @md/results:grid-cols-2 @[54rem]/results:grid-cols-3"

interface ProfessionalResultsProps {
  query: UseQueryResult<PageSlice<ListedProfessional>>
  onReset: () => void
  onPageChange: (page: number) => void
  onToggleSaved: (professional: ListedProfessional) => void
  onViewProfile: (professional: ListedProfessional) => void
}

export function ProfessionalResults({
  query,
  onReset,
  onPageChange,
  onToggleSaved,
  onViewProfile,
}: ProfessionalResultsProps) {
  const { data: results, isPending, isError, isPlaceholderData, refetch } = query

  if (isPending) {
    return (
      <ul aria-busy="true" aria-label="Loading professionals" className={GRID_CLASS}>
        {Array.from({ length: PAGE_SIZE }, (_, index) => (
          <li key={index}>
            <Skeleton className="h-100 rounded-[16px] bg-white" />
          </li>
        ))}
      </ul>
    )
  }

  if (isError) {
    return (
      <EmptyResults
        icon={CloudOff}
        title="We couldn't load professionals"
        description="Check your connection and try again."
        actionLabel="Try again"
        onReset={() => refetch()}
      />
    )
  }

  if (results.total === 0) {
    return (
      <EmptyResults
        title="No professionals match your search"
        description="Try a different date or location, or clear your filters."
        onReset={onReset}
      />
    )
  }

  return (
    <>
      {results.items.some(({ isFeatured }) => isFeatured) && (
        <p className="text-xs leading-[1.4] text-muted-foreground">
          Featured professionals pay to appear first in the recommended order.
        </p>
      )}
      <ul
        aria-busy={isPlaceholderData}
        className={cn(GRID_CLASS, "transition-opacity", isPlaceholderData && "opacity-60")}
      >
        {results.items.map((professional) => (
          <li key={professional.id}>
            <ProfessionalCard
              professional={professional}
              isSaved={professional.isSaved}
              onToggleSaved={() => onToggleSaved(professional)}
              onViewProfile={() => onViewProfile(professional)}
            />
          </li>
        ))}
      </ul>
      <ListFooter slice={results} onPageChange={onPageChange} />
    </>
  )
}
