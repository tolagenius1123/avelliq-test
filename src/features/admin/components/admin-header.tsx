"use client"

import { DashboardHeader } from "@/features/dashboard/components/dashboard-header"
import { DashboardSearch } from "@/features/dashboard/components/dashboard-search"
import { PlaceAndDate } from "@/features/dashboard/components/current-place-and-date"
import { AccountMenu } from "@/features/dashboard/components/profile-menu"
import { BellButton } from "@/features/notifications/components/bell-button"
import { notifyComingSoon } from "@/lib/coming-soon"

import { ADMIN_PROFILE } from "../data/mock-overview"

/** Uses no account data, because the admin dashboard is public until admin sign-in exists. */
export function AdminHeader() {
  return (
    <DashboardHeader
      search={<DashboardSearch />}
      placeAndDate={<PlaceAndDate className="hidden xl:flex" />}
      actions={
        <>
          <BellButton unread={0} onClick={notifyComingSoon} />
          <AccountMenu name={ADMIN_PROFILE.fullName} />
        </>
      }
    />
  )
}
