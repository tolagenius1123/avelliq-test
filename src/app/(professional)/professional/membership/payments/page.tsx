import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalMembershipPayments } from "@/features/professional-dashboard/components/professional-membership-payments"
import { RECEIPT_QUERY_PARAM } from "@/features/professional-dashboard/lib/routes"

export const metadata: Metadata = {
  title: "Payment history",
  description: "Your Avelliq membership payments and receipts.",
  robots: { index: false, follow: false },
}

export default async function ProfessionalMembershipPaymentsPage({
  searchParams,
}: PageProps<"/professional/membership/payments">) {
  const receiptId = (await searchParams)[RECEIPT_QUERY_PARAM]

  return (
    <DashboardPage>
      <ProfessionalMembershipPayments
        receiptId={typeof receiptId === "string" ? receiptId : undefined}
      />
    </DashboardPage>
  )
}
