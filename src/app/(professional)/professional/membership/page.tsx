import type { Metadata } from "next"
import { Suspense } from "react"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalMembership } from "@/features/professional-dashboard/components/professional-membership"

export const metadata: Metadata = {
  title: "Membership & Plan",
  description: "Manage your Avelliq membership and subscription.",
  robots: { index: false, follow: false },
}

export default function ProfessionalMembershipPage() {
  return (
    <DashboardPage>
      <Suspense>
        <ProfessionalMembership />
      </Suspense>
    </DashboardPage>
  )
}
