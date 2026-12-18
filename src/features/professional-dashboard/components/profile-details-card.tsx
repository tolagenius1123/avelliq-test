"use client"

import { ClipboardList } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { DETAIL_QUESTIONS } from "@/features/professional-onboarding/data/detail-sections"
import { useProfessionalDetails } from "@/features/professional-onboarding/hooks/use-professional-details"
import { cn } from "@/lib/utils"

import { ProfileCompletionProgress } from "./profile-completion-progress"

export function ProfileDetailsCard() {
  const { data: answers } = useProfessionalDetails()
  if (!answers) return null

  const answered = Object.keys(answers).length
  if (answered >= DETAIL_QUESTIONS.length) return null

  return (
    <section
      aria-labelledby="profile-details-title"
      className="flex flex-col gap-4 rounded-[16px] bg-leaf-soft p-5"
    >
      <h2
        id="profile-details-title"
        className="flex items-center gap-3 text-base font-medium text-ink-strong"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ClipboardList aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
        Tell Us About Your Experience
      </h2>
      <ProfileCompletionProgress percent={Math.round((answered / DETAIL_QUESTIONS.length) * 100)} />
      <p className="text-sm text-ink-body">
        {answered} of {DETAIL_QUESTIONS.length} questions answered.
      </p>
      <Link
        href={ROUTES.professionalProfileDetails}
        className={cn(buttonVariants({ size: "pill-sm" }), "font-normal")}
      >
        {answered ? "Continue" : "Get Started"}
      </Link>
    </section>
  )
}
