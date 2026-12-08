import type { Metadata } from "next"

import { BookingFlow } from "@/features/booking-flow/components/booking-flow"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"

export const metadata: Metadata = {
  title: "Book care",
  robots: { index: false, follow: false },
}

export default async function BookingPage({
  params,
}: PageProps<"/dashboard/find-care/[professionalId]/book">) {
  const { professionalId } = await params

  return (
    <DashboardPage>
      <BookingFlow professionalId={professionalId} />
    </DashboardPage>
  )
}
