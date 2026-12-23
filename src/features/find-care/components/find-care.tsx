"use client"

import { useQueryClient } from "@tanstack/react-query"
import { useRef, useState } from "react"

import { UnderlineTabs } from "@/components/shared/underline-tabs"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { PostCareRequestDialog } from "@/features/care-request/components/post-care-request-dialog"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { ProfileSheet } from "@/features/professionals/components/profile-sheet"
import { CARE_CATEGORIES, getCategoryLabel } from "@/features/professionals/data/categories"
import { PROFILE_QUERY_PARAM } from "@/features/professionals/lib/routes"
import { useLinkedId } from "@/hooks/use-linked-id"

import { findCareKeys } from "../hooks/find-care-keys"
import { useCareSearch } from "../hooks/use-care-search"
import { useProfessionalListing } from "../hooks/use-professional-listing"
import { useToggleSaved } from "../hooks/use-toggle-saved"
import type { ListedProfessional } from "../types"
import { CareFiltersForm } from "./care-filters-form"
import { CareFiltersSheet } from "./care-filters-sheet"
import { CareSearchForm } from "./care-search-form"
import { ProfessionalResults } from "./professional-results"
import { ResultsToolbar } from "./results-toolbar"

const CATEGORY_TABS = CARE_CATEGORIES.map(({ slug, label }) => ({ value: slug, label }))

export function FindCare() {
  const queryClient = useQueryClient()
  const [profileId, setProfileId] = useState<string>()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isDeepLinkPending, setIsDeepLinkPending] = useState(false)
  const clearLinkedProfile = useLinkedId(PROFILE_QUERY_PARAM, (id) => {
    setProfileId(id)
    setIsProfileOpen(true)
    setIsDeepLinkPending(true)
  })
  const { data: profile } = useProfessionalListing(profileId)
  const search = useCareSearch()
  const { category, criteria, filters, results } = search
  const toggleSaved = useToggleSaved()
  const resultsRef = useRef<HTMLDivElement>(null)

  if (isDeepLinkPending && profile) {
    setIsDeepLinkPending(false)
    if (profile.category !== category) search.setCategory(profile.category)
  }

  const filterProps = { category, filters, onApply: search.setFilters }
  const categoryLabel = getCategoryLabel(category).toLowerCase()
  const total = results.data?.total
  const resultsTitle =
    total === undefined
      ? `Finding ${categoryLabel} professionals`
      : `${total} ${categoryLabel} ${total === 1 ? "professional" : "professionals"}`

  const viewProfile = (professional: ListedProfessional) => {
    queryClient.setQueryData(findCareKeys.listing(professional.id), professional)
    setProfileId(professional.id)
    setIsProfileOpen(true)
  }

  const handleToggleSaved = ({ id, isSaved }: ListedProfessional) =>
    toggleSaved.mutate({ id, isSaved: !isSaved })

  const handleProfileOpenChange = (open: boolean) => {
    setIsProfileOpen(open)
    if (!open) clearLinkedProfile()
  }

  const goToPage = (nextPage: number) => {
    search.setPage(nextPage)
    resultsRef.current?.scrollIntoView({ block: "start" })
  }

  return (
    <>
      <DashboardPageHeader
        title="Find care that feels right"
        description="Discover trusted professionals for the people and places you love."
        action={
          <PostCareRequestDialog
            trigger={<Button size="pill-lg" className="font-normal" />}
            triggerLabel="Post a Care Request"
          />
        }
      />

      <Tabs value={category} onValueChange={search.setCategory} className="gap-6">
        <UnderlineTabs items={CATEGORY_TABS} selected={category} aria-label="Care categories" />
        <CareSearchForm category={category} criteria={criteria} onSearch={search.setCriteria} />

        <TabsContent
          value={category}
          className="grid grid-cols-1 items-start gap-6 @5xl:grid-cols-[236px_minmax(0,1fr)]"
        >
          <aside className="hidden rounded-[12px] border border-stroke bg-white p-5 @5xl:mt-12 @5xl:block">
            <CareFiltersForm {...filterProps} />
          </aside>

          <div
            ref={resultsRef}
            className="@container/results flex scroll-mt-36 flex-col gap-4 md:scroll-mt-24"
          >
            <ResultsToolbar
              title={resultsTitle}
              sort={search.sort}
              onSortChange={search.setSort}
              filtersTrigger={<CareFiltersSheet {...filterProps} />}
            />
            <ProfessionalResults
              query={results}
              onReset={search.reset}
              onPageChange={goToPage}
              onToggleSaved={handleToggleSaved}
              onViewProfile={viewProfile}
            />
          </div>
        </TabsContent>
      </Tabs>

      <ProfileSheet
        professional={profile}
        open={isProfileOpen && profile !== undefined}
        onOpenChange={handleProfileOpenChange}
        isSaved={profile?.isSaved ?? false}
        onToggleSaved={() => profile && handleToggleSaved(profile)}
      />
    </>
  )
}
