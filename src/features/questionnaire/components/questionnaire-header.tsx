import { LogOut } from "lucide-react"

import { Wordmark } from "@/components/layout/wordmark"
import { siteConfig } from "@/config/site"
import { LogoutButton } from "@/features/auth/components/logout-button"

export interface QuestionnaireHeaderProps {
  title?: string
  tagline: string
}

export function QuestionnaireHeader({ title, tagline }: QuestionnaireHeaderProps) {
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
        <div className="flex flex-col gap-1">
          {title && (
            <p className="font-heading text-xl leading-[1.3] font-medium sm:text-2xl">{title}</p>
          )}
          <p className="font-heading text-lg leading-[1.3] text-sand italic">{tagline}</p>
        </div>
      </div>
    </header>
  )
}
