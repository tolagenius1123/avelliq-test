import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalEarnings } from "@/features/professional-dashboard/components/professional-earnings"

export const metadata: Metadata = {
  title: "Earnings",
  description: "Track your earnings and payouts on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalEarningsPage() {
  return (
    <DashboardPage>
      <ProfessionalEarnings />
    </DashboardPage>
  )
}
