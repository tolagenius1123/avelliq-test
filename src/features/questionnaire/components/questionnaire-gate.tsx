"use client"

import type { ReactNode } from "react"

import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"

import { Questionnaire } from "./questionnaire"

/** Holds back the client dashboard until the questionnaire is answered. Render inside AuthGuard. */
export function QuestionnaireGate({ children }: { children: ReactNode }) {
  const { needsQuestionnaire } = useAuthenticatedUser()
  return needsQuestionnaire ? <Questionnaire /> : children
}
