import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalCalendar } from "@/features/professional-dashboard/components/professional-calendar"
import { JOB_QUERY_PARAM } from "@/features/professional-dashboard/lib/routes"

export const metadata: Metadata = {
  title: "Calendar",
  description: "See your bookings and block time on Avelliq.",
  robots: { index: false, follow: false },
}

export default async function ProfessionalCalendarPage({
  searchParams,
}: PageProps<"/professional/calendar">) {
  const jobId = (await searchParams)[JOB_QUERY_PARAM]

  return (
    <DashboardPage>
      <ProfessionalCalendar initialJobId={typeof jobId === "string" ? jobId : undefined} />
    </DashboardPage>
  )
}
