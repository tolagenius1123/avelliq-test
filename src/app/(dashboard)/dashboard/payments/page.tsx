import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { PaymentsOverview } from "@/features/payments/components/payments-overview"

export const metadata: Metadata = {
  title: "Payments",
  description: "Your Avelliq payments and receipts.",
  robots: { index: false, follow: false },
}

export default function PaymentsPage() {
  return (
    <DashboardPage>
      <PaymentsOverview />
    </DashboardPage>
  )
}
