import type { ReactNode } from "react"

import { QuestionnaireHeader, type QuestionnaireHeaderProps } from "./questionnaire-header"

interface QuestionnaireLayoutProps {
  header: QuestionnaireHeaderProps
  children: ReactNode
}

export function QuestionnaireLayout({ header, children }: QuestionnaireLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <QuestionnaireHeader {...header} />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-6 sm:px-10 sm:py-10">
        {children}
      </main>
    </div>
  )
}
