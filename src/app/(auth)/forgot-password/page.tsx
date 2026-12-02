import type { Metadata } from "next"

import { ForgotPasswordFlow } from "@/features/auth/components/forgot-password-flow"
import { PasswordRecoveryShell } from "@/features/auth/components/password-recovery-shell"

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Request a link to reset your Avelliq password.",
}

export default function ForgotPasswordPage() {
  return (
    <PasswordRecoveryShell>
      <ForgotPasswordFlow />
    </PasswordRecoveryShell>
  )
}
