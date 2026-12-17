import { LogOut } from "lucide-react"

import { Wordmark } from "@/components/layout/wordmark"
import { siteConfig } from "@/config/site"
import { LogoutButton } from "@/features/auth/components/logout-button"

export function QuestionnaireHeader() {
  return (
    <header className="flex flex-col gap-2 bg-primary px-5 pt-4 pb-8 text-white sm:px-10">
      <LogoutButton
        variant="ghost"
        className="self-end text-white/80 hover:bg-white/10 hover:text-white"
      >
        <LogOut aria-hidden="true" />
        Logout
      </LogoutButton>
      <div className="flex flex-col items-center gap-4 text-center">
        <Wordmark
          role="img"
          aria-hidden={undefined}
          aria-label={siteConfig.name}
          className="h-7 w-auto sm:h-8"
        />
        <p className="font-heading text-lg leading-[1.3] text-sand italic">
          A life, thoughtfully supported.
        </p>
      </div>
    </header>
  )
}
