import Link from "next/link"

import { ROUTES, siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

import { Wordmark } from "./wordmark"

interface LogoProps {
  inverted?: boolean
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <Link
      href={ROUTES.home}
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "block w-fit shrink-0 py-1 select-none",
        inverted ? "text-white" : "text-primary"
      )}
    >
      <Wordmark className="h-5 w-auto lg:h-6" />
    </Link>
  )
}
