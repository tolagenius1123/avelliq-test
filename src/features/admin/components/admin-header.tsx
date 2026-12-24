"use client"

import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header"
import { DashboardSearch } from "@/features/dashboard/components/dashboard-search"
import { PlaceAndDate } from "@/features/dashboard/components/current-place-and-date"
import { AccountMenu } from "@/features/dashboard/components/profile-menu"
import { BellButton } from "@/features/notifications/components/bell-button"
import { notifyComingSoon } from "@/lib/coming-soon"

/** Admins have no profile, so the account menu shows their email. */
export function AdminHeader() {
  const { displayName } = useAuthenticatedUser()

  return (
    <DashboardHeader
      search={<DashboardSearch />}
      placeAndDate={<PlaceAndDate className="hidden xl:flex" />}
      actions={
        <>
          <BellButton unread={0} onClick={notifyComingSoon} />
          <AccountMenu name={displayName} />
        </>
      }
    />
  )
}
