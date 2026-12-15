import type { Metadata } from "next"

import { AdminReviews } from "@/features/admin/components/admin-reviews"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Reviews",
  description: "Monitor client feedback and manage reported reviews.",
  robots: { index: false, follow: false },
}

export default function AdminReviewsPage() {
  return (
    <DashboardPage>
      <AdminReviews />
    </DashboardPage>
  )
}
