import { LogIn } from "lucide-react"

import { Logo } from "@/components/layout/logo"
import { LogoutButton } from "@/features/auth/components/logout-button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarSeparator,
} from "@/components/ui/sidebar"

import { Fragment } from "react"

import { DASHBOARD_NAVIGATION, type DashboardNavigationKey } from "../data/navigation"
import { DashboardNav } from "./dashboard-nav"
import { SidebarHelpCard } from "./sidebar-help-card"

export function DashboardSidebar({ navigation }: { navigation: DashboardNavigationKey }) {
  const { sections, showHelpCard = true } = DASHBOARD_NAVIGATION[navigation]

  return (
    <Sidebar className="border-r-0!">
      <SidebarHeader className="items-center px-6 pt-6 pb-5">
        <Logo inverted />
      </SidebarHeader>

      <SidebarContent className="gap-0 px-6 pb-6">
        <nav aria-label="Dashboard">
          {sections.map(({ label }, index) => (
            <Fragment key={label ?? index}>
              {index > 0 && <SidebarSeparator className="my-6 mr-0 ml-4 w-auto!" />}
              <SidebarGroup className="p-0">
                {label && (
                  <SidebarGroupLabel className="h-12 px-4 text-base text-white">
                    {label}
                  </SidebarGroupLabel>
                )}
                <SidebarGroupContent>
                  <DashboardNav navigation={navigation} sectionIndex={index} />
                </SidebarGroupContent>
              </SidebarGroup>
            </Fragment>
          ))}
        </nav>
        {showHelpCard && (
          <div className="mt-auto pt-14">
            <SidebarHelpCard />
          </div>
        )}
      </SidebarContent>

      <SidebarFooter className="px-6 pt-4 pb-8">
        <LogoutButton className="h-12 gap-3 rounded-[8px] bg-white/40 text-lg text-support hover:bg-white/55">
          <LogIn aria-hidden="true" className="size-5" />
          Logout
        </LogoutButton>
      </SidebarFooter>
    </Sidebar>
  )
}
