import { User } from "lucide-react"
import Link from "next/link"

import { Magnetic } from "@/components/motion/magnetic"
import { FindCareButton } from "@/components/shared/find-care-button"
import { JoinProfessionalButton } from "@/components/shared/join-professional-button"
import { Button } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { cn } from "@/lib/utils"

const BUTTON_CLASS_NAME = "px-4 xl:max-2xl:text-sm"

export function HeaderActions({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 2xl:gap-6", className)}>
      <Button
        variant="ghost"
        nativeButton={false}
        render={<Link href={ROUTES.signIn} />}
        className="h-9 gap-0.75 px-2 text-sm text-ink-strong"
      >
        <User aria-hidden="true" className="size-3.5" />
        Sign In
      </Button>
      <JoinProfessionalButton className={BUTTON_CLASS_NAME} />
      <Magnetic>
        <FindCareButton className={BUTTON_CLASS_NAME} />
      </Magnetic>
    </div>
  )
}
