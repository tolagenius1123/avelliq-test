"use client"

import { ClipboardList } from "lucide-react"
import { useState } from "react"

import { EmptyState } from "@/components/shared/empty-state"
import { ListSkeleton } from "@/components/shared/list-skeleton"
import { PageNavigation } from "@/components/shared/page-navigation"
import { UnderlineTabs } from "@/components/shared/underline-tabs"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import type { ProfessionalCareRequestView } from "@/features/care-request/types"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"

import { useProfessionalCareRequests } from "../hooks/use-professional-care-requests"
import { CARE_REQUEST_TABS } from "../lib/care-request-status"
import { CareRequestDetailsSheet } from "./care-request-details-sheet"
import { CareRequestRow } from "./care-request-row"

export function ProfessionalCareRequests() {
  const [view, setView] = useState<ProfessionalCareRequestView>("open")
  const [page, setPage] = useState(1)
  const { data, isError, refetch } = useProfessionalCareRequests(view, page)
  const [selectedId, setSelectedId] = useState<string>()
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const requests = data?.items ?? []
  const selected = requests.find(({ id }) => id === selectedId)
  const emptyMessage = CARE_REQUEST_TABS.find(({ value }) => value === view)?.emptyMessage

  const changeView = (next: ProfessionalCareRequestView) => {
    setView(next)
    setPage(1)
  }

  const openDetails = (id: string) => {
    setSelectedId(id)
    setIsSheetOpen(true)
  }

  return (
    <>
      <DashboardPageHeader
        title="Care Requests"
        description="Clients looking for care in your service category. Apply to the ones that fit."
      />
      <Tabs value={view} onValueChange={changeView} className="gap-4">
        <UnderlineTabs items={CARE_REQUEST_TABS} selected={view} aria-label="Care requests" />
        <TabsContent value={view} className="flex flex-col gap-4">
          {isError ? (
            <div
              role="alert"
              className="flex flex-col items-center gap-3 rounded-[16px] bg-white px-5 py-14 text-center text-sm"
            >
              We couldn&apos;t load care requests.
              <Button variant="outline-primary" size="pill-sm" onClick={() => refetch()}>
                Try again
              </Button>
            </div>
          ) : !data ? (
            <ListSkeleton />
          ) : requests.length === 0 ? (
            <EmptyState icon={ClipboardList} message={emptyMessage ?? ""} />
          ) : (
            <>
              <ul className="flex flex-col gap-3">
                {requests.map((request) => (
                  <li key={request.id}>
                    <CareRequestRow
                      request={request}
                      onViewDetails={() => openDetails(request.id)}
                    />
                  </li>
                ))}
              </ul>
              {data.pageCount > 1 && (
                <PageNavigation page={page} pageCount={data.pageCount} onPageChange={setPage} />
              )}
            </>
          )}
        </TabsContent>
      </Tabs>
      <CareRequestDetailsSheet
        request={selected}
        canApply={data?.canApply ?? false}
        applicationsLeft={data?.applicationsLeft ?? null}
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
      />
    </>
  )
}
