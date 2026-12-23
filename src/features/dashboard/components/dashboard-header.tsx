"use client"

import type { ReactNode } from "react"

import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { NotificationsButton } from "@/features/notifications/components/notifications-button"
import { GlobalSearch } from "@/features/search/components/global-search"
import { cn } from "@/lib/utils"

import { CurrentPlaceAndDate } from "./current-place-and-date"
import { ProfileMenu } from "./profile-menu"

interface DashboardHeaderProps {
  search?: ReactNode
  placeAndDate?: ReactNode
  actions?: ReactNode
}

export function DashboardHeader({
  search = <GlobalSearch />,
  placeAndDate = <CurrentPlaceAndDate className="hidden xl:flex" />,
  actions = (
    <>
      <NotificationsButton />
      <ProfileMenu />
    </>
  ),
}: DashboardHeaderProps) {
  const { state } = useSidebar()

  return (
    <header className="sticky top-0 z-20 flex min-h-20 flex-wrap items-center gap-x-4 gap-y-3 bg-white px-4 py-4 md:px-6">
      <SidebarTrigger
        className={cn("size-9.5 bg-linen text-primary", state === "expanded" && "xl:hidden")}
      />
      <div className="order-last w-full md:order-0 md:w-auto md:max-w-97 md:flex-1">{search}</div>

      <div className="ml-auto flex items-center gap-3 md:gap-4">
        {placeAndDate}
        <Separator orientation="vertical" className="hidden h-11 self-center! xl:block" />
        {actions}
      </div>
    </header>
  )
}
