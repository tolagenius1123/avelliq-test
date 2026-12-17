import { AuthGuard } from "@/features/auth/components/auth-guard"
import { DashboardShell } from "@/features/dashboard/components/dashboard-shell"
import { QuestionnaireGate } from "@/features/questionnaire/components/questionnaire-gate"

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <AuthGuard role="CLIENT">
      <QuestionnaireGate>
        <DashboardShell navigation="client">{children}</DashboardShell>
      </QuestionnaireGate>
    </AuthGuard>
  )
}
