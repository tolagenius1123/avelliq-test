import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalBookings } from "@/features/professional-dashboard/components/professional-bookings"

export const metadata: Metadata = {
  title: "My bookings",
  description: "Manage your confirmed and ongoing care services on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalBookingsPage() {
  return (
    <DashboardPage>
      <ProfessionalBookings />
    </DashboardPage>
  )
}
