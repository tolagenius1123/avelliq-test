import type { Metadata } from "next"

import { AdminReports } from "@/features/admin/components/admin-reports"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Reports",
  description: "Track bookings, revenue, and service performance across Avelliq.",
  robots: { index: false, follow: false },
}

export default function AdminReportsPage() {
  return (
    <DashboardPage>
      <AdminReports />
    </DashboardPage>
  )
}
