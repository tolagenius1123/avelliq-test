import { DashboardShell } from "@/features/dashboard/components/dashboard-shell"

export default function ProfessionalLayout({ children }: LayoutProps<"/">) {
  return (
    <DashboardShell role="PROFESSIONAL" navigation="professional">
      {children}
    </DashboardShell>
  )
}
