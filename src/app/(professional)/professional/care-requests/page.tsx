import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalCareRequests } from "@/features/professional-dashboard/components/professional-care-requests"

export const metadata: Metadata = {
  title: "Care Requests",
  description: "Care requests from families on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalCareRequestsPage() {
  return (
    <DashboardPage>
      <ProfessionalCareRequests />
    </DashboardPage>
  )
}
