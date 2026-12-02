import type { CSSProperties, ReactNode } from "react"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AuthGuard } from "@/features/auth/components/auth-guard"
import type { UserRole } from "@/features/auth/types"

import type { DashboardNavigationKey } from "../data/navigation"
import { DashboardHeader } from "./dashboard-header"
import { DashboardSidebar } from "./dashboard-sidebar"

const SIDEBAR_STYLE = { "--sidebar-width": "15rem" } as CSSProperties

interface DashboardShellProps {
  role: UserRole
  navigation: DashboardNavigationKey
  children: ReactNode
}

export function DashboardShell({ role, navigation, children }: DashboardShellProps) {
  return (
    <AuthGuard role={role}>
      <SidebarProvider style={SIDEBAR_STYLE}>
        <DashboardSidebar navigation={navigation} />
        <SidebarInset className="min-w-0">
          <DashboardHeader />
          {children}
        </SidebarInset>
      </SidebarProvider>
    </AuthGuard>
  )
}
