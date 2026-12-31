"use client"

import { ArrowRight, BriefcaseBusiness, Clock, Download, ShieldCheck, UserX } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { notifyComingSoon } from "@/lib/coming-soon"

import { useAdminProfessionalMetrics, useAdminProfessionals } from "../hooks/use-admin-queries"
import { INITIAL_PROFESSIONAL_FILTERS } from "../lib/filter-professionals"
import { formatCount } from "../lib/format"
import type { AdminProfessional, ProfessionalMetrics, SuspensionTarget } from "../types"
import { ProfessionalDetailsSheet } from "./professional-details-sheet"
import { ProfessionalsDirectory } from "./professionals-directory"
import { SuspensionDialog } from "./suspension-dialog"

const toProfessionalStats = (metrics: ProfessionalMetrics): DashboardStat[] => [
  { icon: BriefcaseBusiness, label: "Total professionals", value: formatCount(metrics.total) },
  { icon: ShieldCheck, label: "Verified", value: formatCount(metrics.verified) },
  { icon: Clock, label: "Pending review", value: formatCount(metrics.pendingReview) },
  { icon: UserX, label: "Action required", value: formatCount(metrics.actionRequired) },
]

const OUTLINE_ACTION_CLASS = "h-10 w-full px-6 @2xl/page:w-auto"

function VerificationQueue({
  metrics,
  onReview,
}: {
  metrics: ProfessionalMetrics
  onReview: () => void
}) {
  const { pendingReview, actionRequired } = metrics
  const needingAttention = pendingReview + actionRequired

  return (
    <DashboardCard className="flex-col gap-4 rounded-[10px] border-0 px-4.5 py-3.5 @2xl/page:flex-row @2xl/page:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-background text-ink-strong">
          <ShieldCheck aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {formatCount(needingAttention)} profiles need attention
          </h2>
          <p className="text-sm leading-[1.3] text-muted-foreground">
            Review {formatCount(pendingReview)} pending applications and follow up on{" "}
            {formatCount(actionRequired)} credential issues.
          </p>
        </div>
      </div>
      <Button
        variant="outline-primary"
        size="pill-sm"
        onClick={onReview}
        className={OUTLINE_ACTION_CLASS}
      >
        <ArrowRight aria-hidden="true" />
        Review queue
      </Button>
    </DashboardCard>
  )
}

export function AdminProfessionals() {
  const directory = useAdminProfessionals()
  const { data: metrics } = useAdminProfessionalMetrics()
  const [viewing, setViewing] = useState<AdminProfessional | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [suspending, setSuspending] = useState<SuspensionTarget | null>(null)
  const [isSuspensionOpen, setIsSuspensionOpen] = useState(false)

  const viewDetails = (professional: AdminProfessional) => {
    setViewing(professional)
    setIsDetailsOpen(true)
  }

  /** The prompt replaces the details drawer, whose row is out of date once the change is saved. */
  const toggleSuspension = ({ id, name, availability }: AdminProfessional) => {
    setIsDetailsOpen(false)
    setSuspending({ id, name, type: "professional", isSuspended: availability === "suspended" })
    setIsSuspensionOpen(true)
  }

  const showReviewQueue = () => {
    directory.update({
      ...INITIAL_PROFESSIONAL_FILTERS,
      verification: "needs-attention",
    })
    document.getElementById("professional-directory")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <DashboardPageHeader
        title="Professionals"
        description="Manage service providers, review credentials, and monitor availability."
        action={
          <Button
            variant="outline-primary"
            size="pill-sm"
            onClick={notifyComingSoon}
            className={OUTLINE_ACTION_CLASS}
          >
            <Download aria-hidden="true" />
            Export list
          </Button>
        }
      />

      <StatGrid
        aria-label="Professional totals"
        stats={metrics ? toProfessionalStats(metrics) : null}
      />

      {metrics && metrics.pendingReview + metrics.actionRequired > 0 && (
        <VerificationQueue metrics={metrics} onReview={showReviewQueue} />
      )}

      <ProfessionalsDirectory
        directory={directory}
        onViewDetails={viewDetails}
        onToggleSuspension={toggleSuspension}
      />

      <ProfessionalDetailsSheet
        professional={viewing}
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        onToggleSuspension={toggleSuspension}
      />

      <SuspensionDialog
        target={suspending}
        open={isSuspensionOpen}
        onOpenChange={setIsSuspensionOpen}
      />
    </>
  )
}
