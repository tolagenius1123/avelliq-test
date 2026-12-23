import type { Metadata } from "next"
import { Suspense } from "react"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { FindCare } from "@/features/find-care/components/find-care"

export const metadata: Metadata = {
  title: "Find Care",
  description: "Search and filter trusted care professionals on Avelliq.",
  robots: { index: false, follow: false },
}

export default function FindCarePage() {
  return (
    <DashboardPage>
      <Suspense>
        <FindCare />
      </Suspense>
    </DashboardPage>
  )
}
