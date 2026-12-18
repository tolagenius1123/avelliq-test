import { BadgeCheck, ShieldCheck } from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { profileHref } from "@/features/professionals/lib/routes"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

import type { CareRequestApplicant } from "../types"

export function ApplicantCard({ applicant }: { applicant: CareRequestApplicant }) {
  const { professional, message, isNew } = applicant
  const details = [
    professional.role,
    professional.hourlyRate !== null && `${formatCurrency(professional.hourlyRate)}/hr`,
    professional.experienceYears !== null &&
      `${professional.experienceYears} ${professional.experienceYears === 1 ? "year" : "years"} experience`,
  ].filter(Boolean)

  return (
    <article className="flex flex-col gap-3 rounded-[12px] border-[0.5px] border-stroke p-4">
      <div className="flex items-start gap-3">
        <ProfessionalPortrait
          professional={professional}
          sizes="48px"
          className="size-12 shrink-0 rounded-full text-base"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1 text-muted-foreground">
          <p className="flex items-center gap-1.5 text-base font-medium text-ink-strong">
            {professional.name}
            {professional.isVerified && (
              <BadgeCheck aria-label="Verified" strokeWidth={1.5} className="size-4 text-primary" />
            )}
            {professional.isBackgroundChecked && (
              <ShieldCheck
                aria-label="Background checked"
                strokeWidth={1.5}
                className="size-4 text-primary"
              />
            )}
          </p>
          <p>{details.join(" · ")}</p>
          {professional.area && <p>{professional.area}</p>}
        </div>
        {isNew && (
          <Badge className="h-6 shrink-0 bg-mint px-3 text-xs font-normal text-success">New</Badge>
        )}
      </div>
      {message && (
        <p className="rounded-[8px] bg-background p-3 whitespace-pre-line text-ink-strong">
          {message}
        </p>
      )}
      <Link
        href={profileHref(professional.id)}
        className={cn(
          buttonVariants({ variant: "outline-primary" }),
          "h-11 rounded-full text-base font-normal"
        )}
      >
        View profile and book
      </Link>
    </article>
  )
}
