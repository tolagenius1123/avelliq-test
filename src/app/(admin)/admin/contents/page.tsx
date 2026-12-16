import type { Metadata } from "next"

import { AdminContents } from "@/features/admin/components/admin-contents"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Contents",
  description: "Manage website pages, help articles, and platform announcements.",
  robots: { index: false, follow: false },
}

export default function AdminContentsPage() {
  return (
    <DashboardPage>
      <AdminContents />
    </DashboardPage>
  )
}
