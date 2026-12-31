"use client"

import { Download, Plus, UserCheck, UserPlus, UsersRound, UserX } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { notifyComingSoon } from "@/lib/coming-soon"

import { useAdminUserMetrics, useAdminUsers } from "../hooks/use-admin-queries"
import { formatCount } from "../lib/format"
import type { AdminUser, SuspensionTarget, UserMetrics } from "../types"
import { SuspensionDialog } from "./suspension-dialog"
import { UserDetailsSheet } from "./user-details-sheet"
import { UsersDirectory } from "./users-directory"

const toUserStats = (metrics: UserMetrics): DashboardStat[] => [
  { icon: UsersRound, label: "Total users", value: formatCount(metrics.total) },
  { icon: UserCheck, label: "Active users", value: formatCount(metrics.active) },
  { icon: UserPlus, label: "New this month", value: formatCount(metrics.newThisMonth) },
  { icon: UserX, label: "Suspended users", value: formatCount(metrics.suspended) },
]

export function AdminUsers() {
  const directory = useAdminUsers()
  const { data: metrics } = useAdminUserMetrics()
  const [viewing, setViewing] = useState<AdminUser | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [suspending, setSuspending] = useState<SuspensionTarget | null>(null)
  const [isSuspensionOpen, setIsSuspensionOpen] = useState(false)

  const viewDetails = (user: AdminUser) => {
    setViewing(user)
    setIsDetailsOpen(true)
  }

  /** The prompt replaces the details drawer, whose row is out of date once the change is saved. */
  const toggleSuspension = ({ id, name, type, status }: AdminUser) => {
    setIsDetailsOpen(false)
    setSuspending({ id, name, type, isSuspended: status === "suspended" })
    setIsSuspensionOpen(true)
  }

  return (
    <>
      <DashboardPageHeader
        title="Users"
        description="Manage user accounts, activity, and access across Avelliq."
        action={
          <div className="flex w-full flex-wrap gap-3 @2xl/page:w-auto">
            <Button
              variant="outline-primary"
              size="pill-sm"
              onClick={notifyComingSoon}
              className="h-10 flex-1 px-6 @2xl/page:flex-none"
            >
              <Download aria-hidden="true" />
              Export users
            </Button>
            <Button
              size="pill-sm"
              onClick={notifyComingSoon}
              className="h-10 flex-1 px-6 @2xl/page:flex-none"
            >
              <Plus aria-hidden="true" />
              Add user
            </Button>
          </div>
        }
      />

      <StatGrid aria-label="User totals" stats={metrics ? toUserStats(metrics) : null} />

      <UsersDirectory
        directory={directory}
        onViewDetails={viewDetails}
        onToggleSuspension={toggleSuspension}
      />

      <UserDetailsSheet
        user={viewing}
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
