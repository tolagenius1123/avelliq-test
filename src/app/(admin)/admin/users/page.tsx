import type { Metadata } from "next"

import { AdminUsers } from "@/features/admin/components/admin-users"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Users",
  description: "Manage user accounts, activity, and access across Avelliq.",
  robots: { index: false, follow: false },
}

export default function AdminUsersPage() {
  return (
    <DashboardPage>
      <AdminUsers />
    </DashboardPage>
  )
}
