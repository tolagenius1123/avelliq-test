import type { Metadata } from "next"
import { Suspense } from "react"

import { MyCareRequests } from "@/features/care-request/components/my-care-requests"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Care Requests",
  description: "Post what you need on Avelliq and choose from the professionals who apply.",
  robots: { index: false, follow: false },
}

export default function CareRequestsPage() {
  return (
    <DashboardPage>
      <Suspense>
        <MyCareRequests />
      </Suspense>
    </DashboardPage>
  )
}
