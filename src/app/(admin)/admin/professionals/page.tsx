import type { Metadata } from "next"

import { AdminProfessionals } from "@/features/admin/components/admin-professionals"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Professionals",
  description: "Manage service providers, review credentials, and monitor availability.",
  robots: { index: false, follow: false },
}

export default function AdminProfessionalsPage() {
  return (
    <DashboardPage>
      <AdminProfessionals />
    </DashboardPage>
  )
}
