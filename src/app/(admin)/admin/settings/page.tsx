import type { Metadata } from "next"

import { AdminSettings } from "@/features/admin/components/admin-settings"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage workspace defaults, booking rules, notifications, and admin access.",
  robots: { index: false, follow: false },
}

export default function AdminSettingsPage() {
  return (
    <DashboardPage>
      <AdminSettings />
    </DashboardPage>
  )
}
