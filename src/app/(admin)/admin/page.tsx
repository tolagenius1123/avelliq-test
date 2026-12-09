import type { Metadata } from "next"

import { AdminOverview } from "@/features/admin/components/admin-overview"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "An overview of Avelliq activity.",
  robots: { index: false, follow: false },
}

export default function AdminDashboardPage() {
  return (
    <DashboardPage>
      <AdminOverview />
    </DashboardPage>
  )
}
