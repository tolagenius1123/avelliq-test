import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalReviews } from "@/features/professional-dashboard/components/professional-reviews"

export const metadata: Metadata = {
  title: "Reviews",
  description: "See what clients are saying about your services on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalReviewsPage() {
  return (
    <DashboardPage>
      <ProfessionalReviews />
    </DashboardPage>
  )
}
