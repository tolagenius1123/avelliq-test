import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { ProfessionalProfileForm } from "@/features/professional-dashboard/components/professional-profile-form"

export const metadata: Metadata = {
  title: "My Profile",
  description: "Build the profile families see when they search for care on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalProfilePage() {
  return (
    <DashboardPage>
      <DashboardPageHeader
        title="My profile"
        description="This is what families see in Find Care. Complete the required fields to get listed."
        action={
          <Link
            href={ROUTES.professionalProfileDetails}
            className={buttonVariants({ variant: "outline-primary", size: "pill" })}
          >
            Complete your profile
          </Link>
        }
      />
      <ProfessionalProfileForm />
    </DashboardPage>
  )
}
