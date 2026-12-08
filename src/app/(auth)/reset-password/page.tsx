import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { AuthHeader } from "@/features/auth/components/auth-header"
import { PasswordRecoveryShell } from "@/features/auth/components/password-recovery-shell"
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form"
import { PASSWORD_RECOVERY_CONTENT } from "@/features/auth/data/content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new password for your Avelliq account.",
  robots: { index: false, follow: false },
  // The reset token is in the URL, so never pass it on to other sites through the Referer header.
  referrer: "no-referrer",
}

export default async function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  const { token } = await searchParams
  const resetToken = typeof token === "string" && token.length > 0 ? token : null

  return (
    <PasswordRecoveryShell>
      <AuthHeader {...PASSWORD_RECOVERY_CONTENT[resetToken ? "reset" : "expired"]} />
      {resetToken ? (
        <ResetPasswordForm token={resetToken} />
      ) : (
        <Link
          href={ROUTES.forgotPassword}
          className={cn(buttonVariants({ size: "pill-lg" }), "w-full")}
        >
          Request a New Link
        </Link>
      )}
    </PasswordRecoveryShell>
  )
}
