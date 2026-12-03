"use client"

import { ClipboardList } from "lucide-react"
import { useState } from "react"

import { UnderlineTabs } from "@/components/shared/underline-tabs"
import { EmptyState } from "@/components/shared/empty-state"
import { ListSkeleton } from "@/components/shared/list-skeleton"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"

import { useProfessionalActivity } from "../hooks/use-professional-activity"
import {
  CARE_REQUEST_TABS,
  matchesCareRequestTab,
  type CareRequestTab,
} from "../lib/care-request-status"
import { CareRequestDetailsSheet } from "./care-request-details-sheet"
import { CareRequestRow } from "./care-request-row"

export function ProfessionalCareRequests() {
  const data = useProfessionalActivity()
  const [tab, setTab] = useState<CareRequestTab>("all")
  const [selectedId, setSelectedId] = useState<string>()
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const requests = data?.requests ?? []
  const visible = requests.filter((request) => matchesCareRequestTab(request, tab))
  const selected = requests.find(({ id }) => id === selectedId)
  const emptyMessage = CARE_REQUEST_TABS.find(({ value }) => value === tab)?.emptyMessage

  const openDetails = (id: string) => {
    setSelectedId(id)
    setIsSheetOpen(true)
  }

  return (
    <>
      <DashboardPageHeader
        title="Care Requests"
        description="Review and manage new care requests from clients."
      />
      <Tabs value={tab} onValueChange={(value: CareRequestTab) => setTab(value)} className="gap-4">
        <UnderlineTabs items={CARE_REQUEST_TABS} selected={tab} aria-label="Request status" />
        <TabsContent value={tab}>
          {!data ? (
            <ListSkeleton />
          ) : visible.length === 0 ? (
            <EmptyState icon={ClipboardList} message={emptyMessage ?? ""} />
          ) : (
            <ul className="flex flex-col gap-3">
              {visible.map((request) => (
                <li key={request.id}>
                  <CareRequestRow request={request} onViewDetails={() => openDetails(request.id)} />
                </li>
              ))}
            </ul>
          )}
        </TabsContent>
      </Tabs>
      <CareRequestDetailsSheet
        request={selected}
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
      />
    </>
  )
}
