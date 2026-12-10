import { AdminHeader } from "@/features/admin/components/admin-header"
import { DashboardShell } from "@/features/dashboard/components/dashboard-shell"

export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <DashboardShell role="ADMIN" navigation="admin" header={<AdminHeader />}>
      {children}
    </DashboardShell>
  )
}
