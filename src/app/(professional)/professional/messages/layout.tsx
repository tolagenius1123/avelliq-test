import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { ProfessionalMessagesWorkspace } from "@/features/professional-dashboard/components/professional-messages-workspace"

export default function ProfessionalMessagesLayout({
  children,
}: LayoutProps<"/professional/messages">) {
  return (
    <DashboardPage>
      <ProfessionalMessagesWorkspace>{children}</ProfessionalMessagesWorkspace>
    </DashboardPage>
  )
}
