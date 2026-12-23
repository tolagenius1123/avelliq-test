import type { Metadata } from "next"
import { Suspense } from "react"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalCalendar } from "@/features/professional-dashboard/components/professional-calendar"

export const metadata: Metadata = {
  title: "Calendar",
  description: "See your bookings and block time on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalCalendarPage() {
  return (
    <DashboardPage>
      <Suspense>
        <ProfessionalCalendar />
      </Suspense>
    </DashboardPage>
  )
}
