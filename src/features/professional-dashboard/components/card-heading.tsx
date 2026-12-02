import Link from "next/link"
import type { ReactNode } from "react"

import { ButtonArrow } from "@/components/shared/button-arrow"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CardHeadingProps {
  title: string
  action?: ReactNode
  className?: string
}

export function CardHeading({ title, action, className }: CardHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 px-(--card-spacing)",
        className
      )}
    >
      <h2 className="font-heading text-xl leading-[1.2] font-medium text-primary @xl/page:text-2xl">
        {title}
      </h2>
      {action}
    </div>
  )
}

interface ViewAllLinkProps {
  href: string
  /** Names what the link opens, since several cards share the visible "View all" text. */
  subject: string
  label?: string
}

export function ViewAllLink({ href, subject, label = "View all" }: ViewAllLinkProps) {
  return (
    <Link
      href={href}
      aria-label={`${label}: ${subject}`}
      className={cn(
        buttonVariants({ variant: "link" }),
        "h-auto gap-1.25 p-0 font-normal text-ink-strong"
      )}
    >
      {label}
      <ButtonArrow />
    </Link>
  )
}
