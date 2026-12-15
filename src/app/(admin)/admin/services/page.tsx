import type { Metadata } from "next"

import { AdminServices } from "@/features/admin/components/admin-services"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Services",
  description: "Manage all services offered on Avelliq.",
  robots: { index: false, follow: false },
}

export default function AdminServicesPage() {
  return (
    <DashboardPage>
      <AdminServices />
    </DashboardPage>
  )
}
