import type { Metadata } from "next"

import { AdminBookings } from "@/features/admin/components/admin-bookings"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Bookings",
  description: "Track bookings, service status, and activity across Avelliq in real time.",
  robots: { index: false, follow: false },
}

export default function AdminBookingsPage() {
  return (
    <DashboardPage>
      <AdminBookings />
    </DashboardPage>
  )
}
