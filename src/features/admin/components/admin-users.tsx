"use client"

import { Download, Plus, UserCheck, UserPlus, UsersRound, UserX } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { notifyComingSoon } from "@/lib/coming-soon"

import { MOCK_USERS, USER_METRICS } from "../data/mock-users"
import { formatCount } from "../lib/format"
import type { AdminUser } from "../types"
import { UserDetailsSheet } from "./user-details-sheet"
import { UsersDirectory } from "./users-directory"

const USER_STATS: DashboardStat[] = [
  { icon: UsersRound, label: "Total users", value: formatCount(USER_METRICS.total) },
  { icon: UserCheck, label: "Active users", value: formatCount(USER_METRICS.active) },
  { icon: UserPlus, label: "New this month", value: formatCount(USER_METRICS.newThisMonth) },
  { icon: UserX, label: "Suspended users", value: formatCount(USER_METRICS.suspended) },
]

export function AdminUsers() {
  const [viewing, setViewing] = useState<AdminUser | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const viewDetails = (user: AdminUser) => {
    setViewing(user)
    setIsDetailsOpen(true)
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

      <StatGrid aria-label="User totals" stats={USER_STATS} />

      <UsersDirectory users={MOCK_USERS} onViewDetails={viewDetails} />

      <UserDetailsSheet user={viewing} open={isDetailsOpen} onOpenChange={setIsDetailsOpen} />
    </>
  )
}
