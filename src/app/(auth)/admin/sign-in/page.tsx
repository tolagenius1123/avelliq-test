import type { Metadata } from "next"

import { ROUTES } from "@/config/site"
import { AuthHeader } from "@/features/auth/components/auth-header"
import { AuthShell } from "@/features/auth/components/auth-shell"
import { AuthLinkPrompt } from "@/features/auth/components/auth-switch-prompt"
import { SignInForm } from "@/features/auth/components/sign-in-form"
import { ADMIN_SIGN_IN_CONTENT } from "@/features/auth/data/content"

export const metadata: Metadata = {
  title: "Admin Sign In",
  description: "Sign in to the Avelliq admin dashboard.",
  robots: { index: false, follow: false },
}

export default function AdminSignInPage() {
  const { title, description, tagline } = ADMIN_SIGN_IN_CONTENT

  return (
    <AuthShell
      tagline={tagline}
      footer={
        <AuthLinkPrompt
          question="Not a staff member?"
          action="Go to sign in"
          href={ROUTES.signIn}
        />
      }
    >
      <AuthHeader title={title} description={description} />
      <SignInForm accountRole="ADMIN" />
    </AuthShell>
  )
}
