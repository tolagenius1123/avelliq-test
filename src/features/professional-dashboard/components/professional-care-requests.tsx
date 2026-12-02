"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"

import { useProfessionalActivity } from "../hooks/use-professional-activity"
import { CareRequestItem } from "./care-request-item"

export function ProfessionalCareRequests() {
  const data = useProfessionalActivity()

  return (
    <>
      <DashboardPageHeader
        title="Care Requests"
        description="Families looking for care that matches your services."
      />
      {data ? (
        <ul className="flex flex-col gap-3">
          {data.requests.map((request) => (
            <li key={request.id}>
              <DashboardCard className="rounded-[12px] px-5 py-5">
                <CareRequestItem request={request} />
              </DashboardCard>
            </li>
          ))}
        </ul>
      ) : (
        <Skeleton className="h-60 rounded-[12px] bg-white" />
      )}
    </>
  )
}
