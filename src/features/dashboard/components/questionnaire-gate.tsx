"use client"

import type { ReactNode } from "react"

import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import { ProfessionalRegistration } from "@/features/professional-onboarding/components/professional-registration"
import { ClientQuestionnaire } from "@/features/questionnaire/components/client-questionnaire"

/** Holds back the dashboard until the role's questionnaire is answered. Render inside AuthGuard. */
export function QuestionnaireGate({ children }: { children: ReactNode }) {
  const { needsQuestionnaire, role } = useAuthenticatedUser()

  if (!needsQuestionnaire) return children
  return role === "PROFESSIONAL" ? <ProfessionalRegistration /> : <ClientQuestionnaire />
}
