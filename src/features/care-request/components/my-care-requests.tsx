"use client"

import { ClipboardList } from "lucide-react"
import { useState } from "react"

import { EmptyState } from "@/components/shared/empty-state"
import { ListSkeleton } from "@/components/shared/list-skeleton"
import { Button } from "@/components/ui/button"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { useLinkedId } from "@/hooks/use-linked-id"

import { useCareRequests } from "../hooks/use-care-requests"
import { CARE_REQUEST_QUERY_PARAM } from "../lib/routes"
import { ClientCareRequestRow } from "./client-care-request-row"
import { ClientCareRequestSheet } from "./client-care-request-sheet"
import { PostCareRequestDialog } from "./post-care-request-dialog"

export function MyCareRequests() {
  const { data, isError, refetch } = useCareRequests()
  const [selectedId, setSelectedId] = useState<string>()
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const openDetails = (id: string) => {
    setSelectedId(id)
    setIsSheetOpen(true)
  }
  const clearLinkedRequest = useLinkedId(CARE_REQUEST_QUERY_PARAM, openDetails)

  const handleSheetOpenChange = (open: boolean) => {
    setIsSheetOpen(open)
    if (!open) clearLinkedRequest()
  }

  return (
    <>
      <DashboardPageHeader
        title="Care Requests"
        description="Post what you need and choose from the professionals who apply."
        action={
          <PostCareRequestDialog
            trigger={<Button size="pill-lg" className="font-normal" />}
            triggerLabel="Post a Care Request"
          />
        }
      />
      {isError ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 rounded-[16px] bg-white px-5 py-14 text-center text-sm"
        >
          We couldn&apos;t load your care requests.
          <Button variant="outline-primary" size="pill-sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : !data ? (
        <ListSkeleton />
      ) : data.items.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          message="You haven't posted a care request yet. Post one and matching professionals can apply."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {data.items.map((request) => (
            <li key={request.id}>
              <ClientCareRequestRow
                request={request}
                onViewDetails={() => openDetails(request.id)}
              />
            </li>
          ))}
        </ul>
      )}
      <ClientCareRequestSheet
        id={selectedId}
        open={isSheetOpen}
        onOpenChange={handleSheetOpenChange}
      />
    </>
  )
}
