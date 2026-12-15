import type { Metadata } from "next"

import { AdminPayments } from "@/features/admin/components/admin-payments"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Payments",
  description: "Monitor payments, refunds, and transaction status across Avelliq.",
  robots: { index: false, follow: false },
}

export default function AdminPaymentsPage() {
  return (
    <DashboardPage>
      <AdminPayments />
    </DashboardPage>
  )
}
