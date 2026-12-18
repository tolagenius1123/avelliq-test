"use client"

import { UsersRound } from "lucide-react"
import { useEffect } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"

import { useCareRequest, useMarkApplicantsViewed } from "../hooks/use-care-requests"
import { ApplicantCard } from "./applicant-card"
import { CareRequestFacts, CareRequestSection, CareRequestSheet } from "./care-request-sheet"
import { CareRequestStatePill } from "./care-request-state-pill"
import { CloseCareRequestDialog } from "./close-care-request-dialog"

interface ClientCareRequestSheetProps {
  id?: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ClientCareRequestSheet({ id, open, onOpenChange }: ClientCareRequestSheetProps) {
  const { data: request, isError } = useCareRequest(open ? id : undefined)
  const { mutate: markViewed } = useMarkApplicantsViewed()
  const hasNewApplicants = request?.applicants.some(({ isNew }) => isNew) ?? false

  useEffect(() => {
    if (open && request && hasNewApplicants) markViewed(request.id)
  }, [open, request, hasNewApplicants, markViewed])

  return (
    <CareRequestSheet
      open={open}
      onOpenChange={onOpenChange}
      description="Your care request and the professionals who applied"
      footer={request?.status === "open" && <CloseCareRequestDialog id={request.id} />}
    >
      {isError ? (
        <p role="alert" className="text-base">
          We couldn&apos;t load this care request. Please try again.
        </p>
      ) : !request ? (
        <Skeleton className="h-80 rounded-[12px]" />
      ) : (
        <>
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <p className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
                {request.service}
              </p>
              <p className="text-muted-foreground">{request.location}</p>
            </div>
            <CareRequestStatePill status={request.status} />
          </div>
          <Separator className="bg-stroke/60" />
          <CareRequestFacts request={request} />
          <Separator className="bg-stroke/60" />
          <CareRequestSection title={`Applicants (${request.applicants.length})`}>
            {request.applicants.length === 0 ? (
              <p className="flex items-center gap-2.5 text-base text-muted-foreground">
                <UsersRound aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0" />
                {request.status === "open"
                  ? "No one has applied yet. We'll notify you when someone does."
                  : "No one applied to this request."}
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {request.applicants.map((applicant) => (
                  <li key={applicant.professional.id}>
                    <ApplicantCard applicant={applicant} />
                  </li>
                ))}
              </ul>
            )}
          </CareRequestSection>
        </>
      )}
    </CareRequestSheet>
  )
}
