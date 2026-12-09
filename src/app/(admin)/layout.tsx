import { AdminHeader } from "@/features/admin/components/admin-header"
import { DashboardShell } from "@/features/dashboard/components/dashboard-shell"

// Public until admin sign-in exists. Passing a role to DashboardShell protects it.
export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <DashboardShell navigation="admin" header={<AdminHeader />}>
      {children}
    </DashboardShell>
  )
}
