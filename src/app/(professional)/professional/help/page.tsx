import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { HelpSupport } from "@/features/help/components/help-support"

export const metadata: Metadata = {
  title: "Help & Support",
  description: "Answers to common questions and ways to reach the Avelliq team.",
  robots: { index: false, follow: false },
}

export default function HelpPage() {
  return (
    <DashboardPage>
      <HelpSupport audience="professional" />
    </DashboardPage>
  )
}
