import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { ProfessionalDetailsForm } from "@/features/professional-onboarding/components/professional-details-form"

export const metadata: Metadata = {
  title: "Complete Your Profile",
  description: "Tell Avelliq about your experience, working style, availability and rates.",
  robots: { index: false, follow: false },
}

export default function ProfessionalDetailsPage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Complete your profile"
        description="Tell us about your experience, working style, availability and rates. Every question is optional, and you can come back any time."
      />
      <ProfessionalDetailsForm />
    </DashboardPage>
  )
}
