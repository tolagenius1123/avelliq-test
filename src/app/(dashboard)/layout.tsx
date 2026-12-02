import { DashboardShell } from "@/features/dashboard/components/dashboard-shell"

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <DashboardShell role="CLIENT" navigation="client">
      {children}
    </DashboardShell>
  )
}
