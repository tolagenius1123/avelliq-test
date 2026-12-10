import type { ReactNode } from "react"

import { ROUTES } from "@/config/site"

import { PASSWORD_RECOVERY_TAGLINE } from "../data/content"
import { AuthShell } from "./auth-shell"
import { AuthLinkPrompt } from "./auth-switch-prompt"

export function PasswordRecoveryShell({ children }: { children: ReactNode }) {
  return (
    <AuthShell
      tagline={PASSWORD_RECOVERY_TAGLINE}
      footer={
        <AuthLinkPrompt
          question="Remembered your password?"
          action="Sign In"
          href={ROUTES.signIn}
        />
      }
    >
      {children}
    </AuthShell>
  )
}
