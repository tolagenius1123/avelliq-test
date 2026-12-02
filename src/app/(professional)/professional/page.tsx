import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalOverview } from "@/features/professional-dashboard/components/professional-overview"

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your care schedule, requests and earnings on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalDashboardPage() {
  return (
    <DashboardPage>
      <ProfessionalOverview />
    </DashboardPage>
  )
}
